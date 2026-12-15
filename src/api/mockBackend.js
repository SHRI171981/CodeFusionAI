// In-browser stand-in for the CodeFusion API, so the app runs as a static site.
// Accounts and chats live in localStorage. Set VITE_USE_REAL_API=true to talk to a real backend instead.
//
// Demo logins:  test / 1234   or   demo@codefusion.dev / demo1234
import db from '../../db.json';

const USERS_KEY = 'cf_mock_users';
const CHATS_KEY = 'cf_mock_chats';

const NEWS = [
  { id: 1, title: 'Big-O cheat sheet', content: 'Time and space complexity of common data structures and sorting algorithms, side by side.', url: 'https://www.bigocheatsheet.com/' },
  { id: 2, title: 'Visualise how algorithms work', content: 'Step through sorting, graph and tree algorithms with animations to build intuition.', url: 'https://visualgo.net/' },
  { id: 3, title: 'Python data structures', content: 'A refresher on lists, dictionaries, sets and tuples from the official Python tutorial.', url: 'https://docs.python.org/3/tutorial/datastructures.html' },
  { id: 4, title: 'The JavaScript guide', content: 'Everything from closures to promises, written and kept up to date by MDN.', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide' },
  { id: 5, title: 'Competitive programming algorithms', content: 'A big collection of algorithms with clear explanations and code, from DP to graphs.', url: 'https://cp-algorithms.com/' },
];

const load = (key, fallback) => {
  try {
    return JSON.parse(localStorage.getItem(key)) ?? fallback;
  } catch {
    return fallback;
  }
};
const save = (key, value) => localStorage.setItem(key, JSON.stringify(value));

const DEMO_USERS = [
  { id: 1, name: 'Demo User', email: 'demo@codefusion.dev', password: 'demo1234', contact_no: '9999999999' },
  { id: 2, name: 'Test User', email: 'test', password: '1234', contact_no: '9999999998' },
];

// Stored accounts plus the built-in demo ones (always present, even for older saved data)
const users = () => {
  const stored = load(USERS_KEY, []);
  const merged = [...DEMO_USERS, ...stored.filter((u) => !DEMO_USERS.some((d) => d.email === u.email))];
  save(USERS_KEY, merged);
  return merged;
};
// Sample conversations every demo account starts with, so the chat page is not empty.
const md = (...lines) => lines.join('\n');
const SAMPLE_CHATS = [
  {
    title: 'Two Sum with a hash map',
    turns: [
      ['How do I solve Two Sum efficiently? My nested loop is too slow.',
        md('The nested loop checks every pair, which is **O(n^2)**. You can do it in a single pass with a hash map.', '',
          '**Idea:** for each number `x` you need `target - x`. Remember the numbers you have already seen, so the partner can be looked up in O(1).', '',
          '```python', 'def two_sum(nums, target):', '    seen = {}  # value -> index', '    for i, x in enumerate(nums):',
          '        need = target - x', '        if need in seen:', '            return [seen[need], i]', '        seen[x] = i', '    return []', '```', '',
          '- Time: **O(n)**, space: **O(n)**', '- Check for the partner *before* storing the current number, so a number is never paired with itself.')],
      ['What if there are duplicates, like [3, 3] with target 6?',
        md('That case works with this version. When you reach the second `3`, the first `3` is already in `seen`, so `need = 3` is found and you return `[0, 1]`.', '',
          'Storing the number *after* the check is what makes duplicates safe.')],
    ],
  },
  {
    title: 'Prim or Kruskal for the MST?',
    turns: [
      ['Prim or Kruskal for the Minimum Spanning Tree problem? How do I choose?',
        md('Both give a correct MST. The choice depends on how your graph is stored and how dense it is.', '',
          '**Kruskal**', '- Sort all edges by weight and add the cheapest one that does not form a cycle', '- Needs a union-find (DSU) structure', '- Time: O(E log E), good for sparse graphs', '',
          '**Prim**', '- Grow one tree from a start node, always taking the cheapest edge leaving it', '- Needs a priority queue', '- Time: O(E log V), good for dense graphs', '',
          '**Rule of thumb:** with an edge list, Kruskal is shorter to write. With an adjacency list and many edges, use Prim.')],
    ],
  },
  {
    title: 'Why is my knapsack solution slow?',
    turns: [
      ['My knapsack recursion times out on 40 items:\n\n```python\ndef best(i, cap):\n    if i == n or cap == 0:\n        return 0\n    skip = best(i + 1, cap)\n    if w[i] <= cap:\n        return max(skip, v[i] + best(i + 1, cap - w[i]))\n    return skip\n```',
        md('The logic is right. It is slow because the same `(i, cap)` pair gets solved again and again, so the work grows like **2^n**.', '',
          'Cache the results:', '',
          '```python', 'from functools import lru_cache', '', '@lru_cache(maxsize=None)', 'def best(i, cap):', '    if i == n or cap == 0:', '        return 0',
          '    skip = best(i + 1, cap)', '    if w[i] <= cap:', '        return max(skip, v[i] + best(i + 1, cap - w[i]))', '    return skip', '```', '',
          'Now every pair is solved once, so the cost is **O(n x capacity)**. If the recursion depth worries you, the same idea works bottom-up with a table.')],
    ],
  },
  {
    title: 'Hints for Palindrome Partitioning',
    turns: [
      ['Can you give me hints for Palindrome Partitioning without spoiling the solution?',
        md('Sure. Try these in order and stop as soon as you get unstuck:', '',
          '1. **Start with brute force.** At each position, try every prefix that is a palindrome.',
          '2. **Find the recursion.** After choosing a palindromic prefix, solve the same problem for the rest of the string.',
          '3. **Backtrack.** Keep a list for the current partition: add the prefix, recurse, then remove it.',
          '4. **Speed it up.** Checking "is this a palindrome?" over and over is wasteful. Precompute a table `is_pal[i][j]`.', '',
          'Tell me where you get stuck and I will nudge you a little further.')],
    ],
  },
];

const seedChats = (store) => {
  if (store.seeded) return store;
  DEMO_USERS.forEach((user, ui) => {
    SAMPLE_CHATS.forEach((chat, ci) => {
      // earlier entries get higher ids so they appear first in the list
      const sessionId = (ui + 1) * 100 + (SAMPLE_CHATS.length - ci);
      store.sessions.push({ id: sessionId, user_id: user.id, session_title: chat.title });
      chat.turns.forEach(([question, answer], ti) => {
        const base = sessionId * 100 + ti * 2;
        store.messages.push({ id: base, session_id: sessionId, user_id: user.id, role: 'user', message: question });
        store.messages.push({ id: base + 1, session_id: sessionId, user_id: user.id, role: 'assistant', message: answer });
      });
    });
  });
  store.seeded = true;
  save(CHATS_KEY, store);
  return store;
};

const chats = () => seedChats(load(CHATS_KEY, { sessions: [], messages: [] }));

const fail = (status, detail) => {
  const error = new Error(detail);
  error.response = { status, statusText: detail, data: { detail } };
  return error;
};

const parseBody = (data) => {
  if (!data) return {};
  if (typeof data === 'object' && !(data instanceof URLSearchParams)) return data;
  if (data instanceof URLSearchParams) return Object.fromEntries(data);
  try {
    return JSON.parse(data);
  } catch {
    return Object.fromEntries(new URLSearchParams(data));
  }
};

// Pre-written hints, chosen by topic, so the chat feels alive without an AI backend.
const HINTS = [
  { words: ['tree', 'binary', 'node'], text: 'Think recursively: solve the problem for the left and right subtree, then combine the two answers at the current node. Watch out for the empty tree as your base case.' },
  { words: ['graph', 'path', 'edge', 'vertex'], text: 'Model it as a graph and pick the traversal that fits: BFS for fewest steps, DFS for exploring everything, Dijkstra when edges have weights. Keep a visited set so you never loop.' },
  { words: ['string', 'anagram', 'palindrome', 'substring'], text: 'Count characters with a dictionary or a fixed-size array, or use two pointers moving inwards. Many string problems become O(n) once you stop re-scanning.' },
  { words: ['array', 'sum', 'subarray', 'sort'], text: 'Ask if sorting first helps, then try two pointers or a hash map to avoid the nested loop. That usually takes O(n^2) down to O(n log n) or O(n).' },
  { words: ['dynamic', 'dp', 'optimal', 'minimum', 'maximum'], text: 'Define the state in one sentence, write the recurrence, then add memoisation. Once it works top-down, you can turn it into a table.' },
];

const buildReply = (message) => {
  const lower = message.toLowerCase();
  const question = db.questions.find((q) => message.includes(q.description) || lower.includes(q.title.toLowerCase()));
  const hint = HINTS.find((h) => h.words.some((w) => lower.includes(w)));
  const hasCode = message.includes('```') || /\bdef \b|\bfunction\b|=>|\bfor\s*\(/.test(message);
  const lines = [];
  lines.push(question ? `Let's work through **${question.title}** together.` : "Good question. Let's break it down.");
  lines.push('');
  lines.push('1. **Restate the problem** in your own words and check it against the examples.');
  lines.push('2. **Pick the simplest approach that works**, then look for a faster one.');
  lines.push('3. **List the edge cases**: empty input, a single element, duplicates, very large values.');
  if (hint) lines.push('', `**Hint:** ${hint.text}`);
  if (hasCode) lines.push('', 'I can see your code. Run it against the examples first and compare the output line by line. The first mismatch usually points straight at the bug.');
  if (question?.constraints?.length) {
    lines.push('', '**Keep in mind the constraints:**');
    question.constraints.slice(0, 3).forEach((c) => lines.push(`- ${c.description}`));
  }
  lines.push('', '*Demo mode: these are pre-written hints. Connect the AI backend for live answers.*');
  return lines.join('\n');
};

const titleFor = (message) => {
  const question = db.questions.find((q) => message.includes(q.description));
  if (question) return question.title;
  const clean = message.replace(/\s+/g, ' ').trim();
  return clean.length > 40 ? `${clean.slice(0, 40)}...` : clean || 'New chat';
};

const route = (method, url, body) => {
  const path = url.replace(/^https?:\/\/[^/]+/, '').replace(/\/+$/, '');

  if (method === 'post' && path === '/login') {
    const user = users().find((u) => u.email === body.username && u.password === body.password);
    if (!user) throw fail(401, 'Incorrect email or password');
    return { status: 200, data: { access_token: `mock-token-${user.id}`, user_id: user.id, token_type: 'bearer' } };
  }

  if (method === 'post' && path === '/user') {
    const list = users();
    if (list.some((u) => u.email === body.email)) throw fail(409, 'An account with this email already exists');
    list.push({ id: Math.max(0, ...list.map((u) => u.id)) + 1, name: body.name, email: body.email, password: body.password, contact_no: body.contact_no });
    save(USERS_KEY, list);
    return { status: 201, data: { message: 'User created' } };
  }

  if (method === 'get' && path === '/questions') return { status: 200, data: { questions: db.questions } };
  if (method === 'get' && path === '/news') return { status: 200, data: { articles: NEWS } };

  let m;
  if (method === 'get' && (m = path.match(/^\/chat\/sessions\/(\d+)$/))) {
    const sessions = chats().sessions.filter((s) => s.user_id === Number(m[1])).sort((a, b) => b.id - a.id);
    return { status: 200, data: sessions };
  }
  if (method === 'get' && (m = path.match(/^\/chat\/history\/(\d+)$/))) {
    return { status: 200, data: chats().messages.filter((x) => x.session_id === Number(m[1])) };
  }

  if (method === 'post' && path === '/chat/start') {
    const store = chats();
    const sessionId = Math.max(0, ...store.sessions.map((s) => s.id)) + 1;
    const title = titleFor(body.message);
    store.sessions.push({ id: sessionId, user_id: Number(body.user_id), session_title: title });
    const stamp = Date.now();
    store.messages.push({ id: stamp, session_id: sessionId, user_id: Number(body.user_id), role: 'user', message: body.message });
    const reply = { id: stamp + 1, session_id: sessionId, session_title: title, user_id: Number(body.user_id), role: 'assistant', message: buildReply(body.message) };
    store.messages.push(reply);
    save(CHATS_KEY, store);
    return { status: 200, data: { message: reply } };
  }

  if (method === 'post' && path === '/chat/message') {
    const store = chats();
    const stamp = Date.now();
    store.messages.push({ id: stamp, session_id: body.session_id, user_id: Number(body.user_id), role: 'user', message: body.message });
    const reply = { id: stamp + 1, session_id: body.session_id, user_id: Number(body.user_id), role: 'assistant', message: buildReply(body.message) };
    store.messages.push(reply);
    save(CHATS_KEY, store);
    return { status: 200, data: reply };
  }

  throw fail(404, `No mock for ${method.toUpperCase()} ${path}`);
};

export const mockAdapter = (config) =>
  new Promise((resolve, reject) => {
    const delay = 250 + Math.random() * 450; // feels like a real network call
    setTimeout(() => {
      try {
        const result = route((config.method || 'get').toLowerCase(), config.url || '', parseBody(config.data));
        resolve({ ...result, statusText: 'OK', headers: {}, config, request: {} });
      } catch (error) {
        reject(error);
      }
    }, delay);
  });
