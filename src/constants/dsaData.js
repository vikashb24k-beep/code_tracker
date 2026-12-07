export const TOPICS = [
  'Array',
  'String',
  'Hashing',
  'Two Pointers',
  'Sliding Window',
  'Stack',
  'Queue',
  'Linked List',
  'Binary Search',
  'Tree',
  'Graph',
  'Heap / Priority Queue',
  'Greedy',
  'Backtracking',
  'Dynamic Programming',
  'Trie',
  'Bit Manipulation',
  'Math',
];

export const DIFFICULTIES = ['Easy', 'Medium', 'Hard'];

export const STATUSES = ['Pending', 'Completed', 'Revision Needed'];

export const STATUS_CYCLE = {
  Pending: 'Completed',
  Completed: 'Revision Needed',
  'Revision Needed': 'Pending',
};

export const DIFFICULTY_STYLES = {
  Easy: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/20',
  Medium: 'bg-amber-500/10 text-amber-400 border-amber-500/20',
  Hard: 'bg-rose-500/10 text-rose-400 border-rose-500/20',
};

export const STATUS_STYLES = {
  Completed: 'bg-emerald-500/10 text-emerald-400 border-emerald-500/25 hover:bg-emerald-500/20',
  Pending: 'bg-sky-500/10 text-sky-400 border-sky-500/25 hover:bg-sky-500/20',
  'Revision Needed': 'bg-amber-500/10 text-amber-400 border-amber-500/25 hover:bg-amber-500/20',
};

export const EMPTY_NOTES = {
  approach: '',
  algorithm: '',
  timeComplexity: '',
  spaceComplexity: '',
  mistakes: '',
};

const GRAPH_RAW_ITEMS = [
  // Theory and traversals (3)
  { number: 10001, title: 'Introduction to Graph', subtopic: 'Theory and traversals', difficulty: 'Easy', url: '' },
  { number: 10002, title: 'Traversal Techniques', subtopic: 'Theory and traversals', difficulty: 'Medium', url: '' },
  { number: 10003, title: 'Connected Components', subtopic: 'Theory and traversals', difficulty: 'Medium', url: '' },

  // Traversal Problems (8)
  { number: 547, title: 'Number of provinces', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-provinces/' },
  { number: 200, title: 'Number of islands', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-islands/' },
  { number: 733, title: 'Flood fill algorithm', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/flood-fill/' },
  { number: 1020, title: 'Number of enclaves', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-enclaves/' },
  { number: 994, title: 'Rotten Oranges', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/rotting-oranges/' },
  { number: 542, title: 'Distance of nearest cell having one', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/01-matrix/' },
  { number: 130, title: 'Surrounded Regions', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/surrounded-regions/' },
  { number: 694, title: 'Number of distinct islands', subtopic: 'Traversal Problems', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-distinct-islands/' },

  // Cycles (4)
  { number: 10004, title: 'Detect a cycle in an undirected graph', subtopic: 'Cycles', difficulty: 'Medium', url: '' },
  { number: 785, title: 'Bipartite graph', subtopic: 'Cycles', difficulty: 'Medium', url: 'https://leetcode.com/problems/is-graph-bipartite/' },
  { number: 10005, title: "Topological sort or Kahn's algorithm", subtopic: 'Cycles', difficulty: 'Medium', url: '' },
  { number: 10006, title: 'Detect a cycle in a directed graph', subtopic: 'Cycles', difficulty: 'Medium', url: '' },

  // Hard Problems (8)
  { number: 802, title: 'Find eventual safe states', subtopic: 'Hard Problems', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-eventual-safe-states/' },
  { number: 207, title: 'Course Schedule I', subtopic: 'Hard Problems', difficulty: 'Hard', url: 'https://leetcode.com/problems/course-schedule/' },
  { number: 210, title: 'Course Schedule II', subtopic: 'Hard Problems', difficulty: 'Hard', url: 'https://leetcode.com/problems/course-schedule-ii/' },
  { number: 269, title: 'Alien Dictionary', subtopic: 'Hard Problems', difficulty: 'Hard', url: 'https://leetcode.com/problems/alien-dictionary/' },
  { number: 10007, title: 'Shortest path in DAG', subtopic: 'Hard Problems', difficulty: 'Medium', url: '' },
  { number: 10008, title: 'Shortest path in undirected graph with unit weights', subtopic: 'Hard Problems', difficulty: 'Medium', url: '' },
  { number: 127, title: 'Word ladder I', subtopic: 'Hard Problems', difficulty: 'Hard', url: 'https://leetcode.com/problems/word-ladder/' },
  { number: 126, title: 'Word ladder II', subtopic: 'Hard Problems', difficulty: 'Hard', url: 'https://leetcode.com/problems/word-ladder-ii/' },

  // Shortest Path Algorithms (12)
  { number: 10009, title: "Dijkstra's algorithm", subtopic: 'Shortest Path Algorithms', difficulty: 'Medium', url: '' },
  { number: 10010, title: 'Print Shortest Path', subtopic: 'Shortest Path Algorithms', difficulty: 'Medium', url: '' },
  { number: 1091, title: 'Shortest Distance in a Binary Maze', subtopic: 'Shortest Path Algorithms', difficulty: 'Medium', url: 'https://leetcode.com/problems/shortest-path-in-binary-matrix/' },
  { number: 1631, title: 'Path with minimum effort', subtopic: 'Shortest Path Algorithms', difficulty: 'Medium', url: 'https://leetcode.com/problems/path-with-minimum-effort/' },
  { number: 787, title: 'Cheapest flight within K stops', subtopic: 'Shortest Path Algorithms', difficulty: 'Hard', url: 'https://leetcode.com/problems/cheapest-flights-within-k-stops/' },
  { number: 10011, title: 'Minimum multiplications to reach end', subtopic: 'Shortest Path Algorithms', difficulty: 'Hard', url: '' },
  { number: 1976, title: 'Number of ways to arrive at destination', subtopic: 'Shortest Path Algorithms', difficulty: 'Hard', url: 'https://leetcode.com/problems/number-of-ways-to-arrive-at-destination/' },
  { number: 10012, title: 'Bellman ford algorithm', subtopic: 'Shortest Path Algorithms', difficulty: 'Hard', url: '' },
  { number: 10013, title: 'Floyd warshall algorithm', subtopic: 'Shortest Path Algorithms', difficulty: 'Hard', url: '' },
  { number: 1334, title: 'Find the city with the smallest number of neighbors', subtopic: 'Shortest Path Algorithms', difficulty: 'Hard', url: 'https://leetcode.com/problems/find-the-city-with-the-smallest-number-of-neighbors-at-a-threshold-distance/' },
  { number: 743, title: 'Network Delay Time', subtopic: 'Shortest Path Algorithms', difficulty: 'Medium', url: 'https://leetcode.com/problems/network-delay-time/' },
  { number: 778, title: 'Swim in Rising Water', subtopic: 'Shortest Path Algorithms', difficulty: 'Hard', url: 'https://leetcode.com/problems/swim-in-rising-water/' },

  // Minimum Spanning Tree (3)
  { number: 10014, title: 'MST theory', subtopic: 'Minimum Spanning Tree', difficulty: 'Medium', url: '' },
  { number: 10015, title: 'Disjoint Set', subtopic: 'Minimum Spanning Tree', difficulty: 'Medium', url: '' },
  { number: 10016, title: 'Find the MST weight', subtopic: 'Minimum Spanning Tree', difficulty: 'Medium', url: '' },

  // Hard Problems II (5)
  { number: 1319, title: 'Number of operations to make network connected', subtopic: 'Hard Problems II', difficulty: 'Medium', url: 'https://leetcode.com/problems/number-of-operations-to-make-network-connected/' },
  { number: 721, title: 'Accounts merge', subtopic: 'Hard Problems II', difficulty: 'Medium', url: 'https://leetcode.com/problems/accounts-merge/' },
  { number: 305, title: 'Number of islands II', subtopic: 'Hard Problems II', difficulty: 'Hard', url: 'https://leetcode.com/problems/number-of-islands-ii/' },
  { number: 827, title: 'Making a large island', subtopic: 'Hard Problems II', difficulty: 'Hard', url: 'https://leetcode.com/problems/making-a-large-island/' },
  { number: 947, title: 'Most stones removed with same row or column', subtopic: 'Hard Problems II', difficulty: 'Hard', url: 'https://leetcode.com/problems/most-stones-removed-with-same-row-or-column/' },

  // Additional Algorithms (3)
  { number: 10017, title: "Kosaraju's algorithm", subtopic: 'Additional Algorithms', difficulty: 'Hard', url: '' },
  { number: 1192, title: 'Bridges in graph', subtopic: 'Additional Algorithms', difficulty: 'Hard', url: 'https://leetcode.com/problems/critical-connections-in-a-network/' },
  { number: 10018, title: 'Articulation point in graph', subtopic: 'Additional Algorithms', difficulty: 'Hard', url: '' },
];

export const GRAPH_SHEET_QUESTIONS = GRAPH_RAW_ITEMS.map((item, idx) => ({
  id: `graph-${item.number}`,
  number: item.number,
  title: item.title,
  url: item.url,
  topic: 'Graph',
  subtopic: item.subtopic,
  sheetOrder: idx + 1,
  difficulty: item.difficulty,
  status: 'Pending',
  notes: { ...EMPTY_NOTES },
  createdAt: 1700000000000 + idx,
  updatedAt: 1700000000000 + idx,
}));

export const SAMPLE_QUESTIONS = [
  {
    id: 'sample-1',
    number: 1,
    title: 'Two Sum',
    url: 'https://leetcode.com/problems/two-sum/',
    topic: 'Hashing',
    subtopic: '',
    difficulty: 'Easy',
    status: 'Completed',
    notes: {
      approach: 'Use a hash map to store value -> index while scanning once.',
      algorithm: 'For each num, compute complement = target - num. If complement is in map, return [map[complement], i]; otherwise store map[num] = i.',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(n)',
      mistakes: 'Avoid using the same element twice; check map before inserting current index.',
    },
    createdAt: Date.now() - 1000 * 60 * 60 * 48,
    updatedAt: Date.now() - 1000 * 60 * 60 * 48,
  },
  {
    id: 'sample-53',
    number: 53,
    title: 'Maximum Subarray',
    url: 'https://leetcode.com/problems/maximum-subarray/',
    topic: 'Dynamic Programming',
    subtopic: '',
    difficulty: 'Medium',
    status: 'Completed',
    notes: {
      approach: "Kadane's Algorithm: track best subarray ending at current index.",
      algorithm: 'Maintain currentSum = max(num, currentSum + num) and maxSum = max(maxSum, currentSum).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      mistakes: 'Initializing maxSum to 0 fails when all elements are negative; initialize with nums[0].',
    },
    createdAt: Date.now() - 1000 * 60 * 60 * 36,
    updatedAt: Date.now() - 1000 * 60 * 60 * 36,
  },
  {
    id: 'sample-121',
    number: 121,
    title: 'Best Time to Buy and Sell Stock',
    url: 'https://leetcode.com/problems/best-time-to-buy-and-sell-stock/',
    topic: 'Greedy',
    subtopic: '',
    difficulty: 'Easy',
    status: 'Pending',
    notes: {
      approach: 'Track the minimum price seen so far and calculate potential profit at each day.',
      algorithm: 'Initialize minPrice = Infinity, maxProfit = 0. Update minPrice = min(minPrice, price) and maxProfit = max(maxProfit, price - minPrice).',
      timeComplexity: 'O(n)',
      spaceComplexity: 'O(1)',
      mistakes: '',
    },
    createdAt: Date.now() - 1000 * 60 * 60 * 12,
    updatedAt: Date.now() - 1000 * 60 * 60 * 12,
  },
  {
    id: 'sample-23',
    number: 23,
    title: 'Merge k Sorted Lists',
    url: 'https://leetcode.com/problems/merge-k-sorted-lists/',
    topic: 'Heap / Priority Queue',
    subtopic: '',
    difficulty: 'Hard',
    status: 'Pending',
    notes: {
      approach: 'Use a Min-Heap of size k or Divide & Conquer pairwise merge.',
      algorithm: 'Push head of each non-empty list into min-heap. Pop smallest node, attach to result, push node.next if non-null.',
      timeComplexity: 'O(N log k)',
      spaceComplexity: 'O(k) for heap',
      mistakes: 'Watch out for empty input lists or null list heads inside the array.',
    },
    createdAt: Date.now() - 1000 * 60 * 60 * 6,
    updatedAt: Date.now() - 1000 * 60 * 60 * 6,
  },
];
