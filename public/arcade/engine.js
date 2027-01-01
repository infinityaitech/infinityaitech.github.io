// Small chess engine: full legal move rules plus an alpha-beta opponent.
// Board is a 64-char array, index 0 = a8. Upper case = white, '.' = empty.
(function (root) {
  const START = 'rnbqkbnr/pppppppp/8/8/8/8/PPPPPPPP/RNBQKBNR w KQkq - 0 1';

  function fromFEN(fen) {
    const [rows, turn, castle, ep, half] = fen.split(' ');
    const board = [];
    for (const ch of rows) {
      if (ch === '/') continue;
      if (/\d/.test(ch)) for (let i = 0; i < +ch; i++) board.push('.');
      else board.push(ch);
    }
    return { board, white: turn === 'w', castle: castle === '-' ? '' : castle,
      ep: ep === '-' ? -1 : (8 - +ep[1]) * 8 + ep.charCodeAt(0) - 97, half: +half || 0 };
  }

  const isWhite = (p) => p !== '.' && p === p.toUpperCase();
  const own = (p, white) => p !== '.' && isWhite(p) === white;
  const KNIGHT = [[1, 2], [2, 1], [-1, 2], [-2, 1], [1, -2], [2, -1], [-1, -2], [-2, -1]];
  const ROOK = [[1, 0], [-1, 0], [0, 1], [0, -1]];
  const BISHOP = [[1, 1], [1, -1], [-1, 1], [-1, -1]];
  const ROYAL = ROOK.concat(BISHOP);

  function attacked(board, sq, byWhite) {
    const r = sq >> 3, c = sq & 7;
    const at = (rr, cc) => (rr >= 0 && rr < 8 && cc >= 0 && cc < 8 ? board[rr * 8 + cc] : null);
    const want = (ch) => (byWhite ? ch.toUpperCase() : ch);
    const pr = byWhite ? r + 1 : r - 1;
    if (at(pr, c - 1) === want('p') || at(pr, c + 1) === want('p')) return true;
    for (const [dr, dc] of KNIGHT) if (at(r + dr, c + dc) === want('n')) return true;
    for (const [dr, dc] of ROYAL) if (at(r + dr, c + dc) === want('k')) return true;
    for (const [dirs, kind] of [[ROOK, 'r'], [BISHOP, 'b']]) {
      for (const [dr, dc] of dirs) {
        for (let i = 1; ; i++) {
          const p = at(r + dr * i, c + dc * i);
          if (p === null) break;
          if (p === '.') continue;
          if (p === want(kind) || p === want('q')) return true;
          break;
        }
      }
    }
    return false;
  }

  function inCheck(s, white = s.white) {
    return attacked(s.board, s.board.indexOf(white ? 'K' : 'k'), !white);
  }

  function pseudo(s) {
    const { board, white } = s;
    const out = [];
    for (let from = 0; from < 64; from++) {
      const p = board[from];
      if (!own(p, white)) continue;
      const t = p.toLowerCase(), r = from >> 3, c = from & 7;
      const add = (to, extra) => out.push({ from, to, ...extra });
      if (t === 'p') {
        const d = white ? -1 : 1, start = white ? 6 : 1, last = white ? 0 : 7;
        const push = (to) => {
          if (to >> 3 === last) for (const promo of 'qrbn') add(to, { promo });
          else add(to);
        };
        const one = from + d * 8;
        if (board[one] === '.') {
          push(one);
          if (r === start && board[one + d * 8] === '.') add(one + d * 8, { double: true });
        }
        for (const dc of [-1, 1]) {
          if (c + dc < 0 || c + dc > 7) continue;
          const to = one + dc;
          if (board[to] !== '.' && isWhite(board[to]) !== white) push(to);
          else if (to === s.ep) add(to, { enPassant: true });
        }
        continue;
      }
      const dirs = t === 'n' ? KNIGHT : t === 'b' ? BISHOP : t === 'r' ? ROOK : ROYAL;
      const slide = t === 'b' || t === 'r' || t === 'q';
      for (const [dr, dc] of dirs) {
        for (let i = 1; i < 8; i++) {
          const rr = r + dr * i, cc = c + dc * i;
          if (rr < 0 || rr > 7 || cc < 0 || cc > 7) break;
          const to = rr * 8 + cc;
          if (own(board[to], white)) break;
          add(to);
          if (board[to] !== '.' || !slide) break;
        }
      }
      if (t === 'k') {
        const home = white ? 60 : 4;
        if (from !== home || attacked(board, home, !white)) continue;
        const rook = white ? 'R' : 'r';
        if (s.castle.includes(white ? 'K' : 'k') && board[home + 3] === rook &&
          board[home + 1] === '.' && board[home + 2] === '.' && !attacked(board, home + 1, !white))
          add(home + 2, { castleSide: 'k' });
        if (s.castle.includes(white ? 'Q' : 'q') && board[home - 4] === rook &&
          board[home - 1] === '.' && board[home - 2] === '.' && board[home - 3] === '.' &&
          !attacked(board, home - 1, !white))
          add(home - 2, { castleSide: 'q' });
      }
    }
    return out;
  }

  const CORNERS = { 63: 'K', 56: 'Q', 7: 'k', 0: 'q' };

  function apply(s, m) {
    const board = s.board.slice();
    const piece = board[m.from], target = board[m.to];
    board[m.to] = m.promo ? (s.white ? m.promo.toUpperCase() : m.promo) : piece;
    board[m.from] = '.';
    if (m.enPassant) board[m.to + (s.white ? 8 : -8)] = '.';
    if (m.castleSide === 'k') { board[m.to - 1] = board[m.to + 1]; board[m.to + 1] = '.'; }
    if (m.castleSide === 'q') { board[m.to + 1] = board[m.to - 2]; board[m.to - 2] = '.'; }
    let castle = s.castle;
    if (piece === 'K') castle = castle.replace(/[KQ]/g, '');
    if (piece === 'k') castle = castle.replace(/[kq]/g, '');
    for (const sq of [m.from, m.to]) if (CORNERS[sq]) castle = castle.replace(CORNERS[sq], '');
    return { board, white: !s.white, castle, ep: m.double ? (m.from + m.to) / 2 : -1,
      half: piece.toLowerCase() === 'p' || target !== '.' ? 0 : s.half + 1 };
  }

  const legal = (s) => pseudo(s).filter((m) => !inCheck(apply(s, m), s.white));

  const VALUE = { p: 100, n: 320, b: 330, r: 500, q: 900, k: 0 };
  function evaluate(s) {
    let score = 0;
    for (let i = 0; i < 64; i++) {
      const p = s.board[i];
      if (p === '.') continue;
      const t = p.toLowerCase(), w = isWhite(p);
      const r = w ? i >> 3 : 7 - (i >> 3), c = i & 7;
      const centre = 6 - Math.abs(3.5 - r) - Math.abs(3.5 - c);
      let v = VALUE[t];
      if (t === 'p') v += (6 - r) * 8 + (c > 1 && c < 6 ? centre * 4 : 0);
      else if (t === 'n' || t === 'b') v += centre * 8;
      else if (t === 'q') v += centre * 2;
      else if (t === 'r') v += r === 1 ? 20 : 0;
      else v += r === 7 ? (c < 3 || c > 5 ? 30 : 0) : -20;
      score += w ? v : -v;
    }
    return s.white ? score : -score;
  }

  const order = (s, moves) => moves.sort((a, b) => weight(s, b) - weight(s, a));
  function weight(s, m) {
    const victim = s.board[m.to];
    return (victim !== '.' ? 10 * VALUE[victim.toLowerCase()] - VALUE[s.board[m.from].toLowerCase()] / 10 + 1000 : 0) +
      (m.promo === 'q' ? 900 : 0);
  }

  function quiet(s, alpha, beta, depth) {
    const stand = evaluate(s);
    if (stand >= beta || depth === 0) return stand;
    if (stand > alpha) alpha = stand;
    for (const m of order(s, pseudo(s).filter((x) => s.board[x.to] !== '.'))) {
      const next = apply(s, m);
      if (inCheck(next, s.white)) continue;
      const v = -quiet(next, -beta, -alpha, depth - 1);
      if (v >= beta) return v;
      if (v > alpha) alpha = v;
    }
    return alpha;
  }

  function search(s, depth, alpha, beta) {
    if (depth === 0) return quiet(s, alpha, beta, 4);
    let any = false;
    for (const m of order(s, pseudo(s))) {
      const next = apply(s, m);
      if (inCheck(next, s.white)) continue;
      any = true;
      const v = -search(next, depth - 1, -beta, -alpha);
      if (v >= beta) return v;
      if (v > alpha) alpha = v;
    }
    if (!any) return inCheck(s) ? -100000 - depth : 0;
    return alpha;
  }

  function best(s, depth, noise = 0) {
    let pick = null, top = -Infinity;
    for (const m of order(s, legal(s))) {
      const floor = noise ? -Infinity : top;
      const v = -search(apply(s, m), depth - 1, -Infinity, -floor) + (noise ? Math.random() * noise : 0);
      if (v > top) { top = v; pick = m; }
    }
    return pick;
  }

  const api = { START, fromFEN, apply, legal, inCheck, best };
  if (typeof module !== 'undefined') module.exports = api;
  else root.Chess = api;
})(typeof self !== 'undefined' ? self : this);
