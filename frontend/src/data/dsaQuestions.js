// Comprehensive DSA Question Bank with Starter Code Templates
// Organized by topic and difficulty level

export const DSA_QUESTIONS = [
  // ARRAYS - Easy
  {
    id: 1,
    title: "Two Sum",
    difficulty: "Easy",
    topic: "Arrays",
    description:
      "Given an array of integers nums and an integer target, return the indices of the two numbers that add up to target. You may assume each input has exactly one solution, and you cannot use the same element twice.",
    examples: [
      {
        input: "nums = [2,7,11,15], target = 9",
        output: "[0,1]",
        explanation: "nums[0] + nums[1] = 2 + 7 = 9",
      },
      {
        input: "nums = [3,2,4], target = 6",
        output: "[1,2]",
        explanation: "nums[1] + nums[2] = 2 + 4 = 6",
      },
    ],
    constraints: [
      "2 <= nums.length <= 10^4",
      "-10^9 <= nums[i] <= 10^9",
      "-10^9 <= target <= 10^9",
    ],
    testCases: [
      { input: "[2,7,11,15], 9", expected: "[0,1]", passed: false },
      { input: "[3,2,4], 6", expected: "[1,2]", passed: false },
      { input: "[3,3], 6", expected: "[0,1]", passed: false },
    ],
    templates: {
      python: `def twoSum(nums, target):
    """
    Args:
        nums: List of integers
        target: Target sum
    
    Returns:
        List of two indices
    """
    # Write your solution here
    pass`,
      javascript: `function twoSum(nums, target) {
    // Args:
    //   nums: Array of integers
    //   target: Target sum
    // Returns:
    //   Array of two indices
    
    // Write your solution here
}`,
      java: `class Solution {
    public int[] twoSum(int[] nums, int target) {
        // Write your solution here
        return new int[2];
    }
}`,
      cpp: `class Solution {
public:
    vector<int> twoSum(vector<int>& nums, int target) {
        // Write your solution here
        return vector<int>();
    }
};`,
    },
  },

  // ARRAYS - Easy
  {
    id: 2,
    title: "Best Time to Buy and Sell Stock",
    difficulty: "Easy",
    topic: "Arrays",
    description:
      "You are given an array prices where prices[i] is the price of a given stock on the ith day. You want to maximize your profit by choosing a single day to buy one stock and a different day in the future to sell that stock. Return the maximum profit you can achieve from this transaction. If you cannot achieve any profit, return 0.",
    examples: [
      {
        input: "prices = [7,1,5,3,6,4]",
        output: "5",
        explanation: "Buy on day 2 (price = 1) and sell on day 5 (price = 6), profit = 6-1 = 5.",
      },
      {
        input: "prices = [7,6,4,3,1]",
        output: "0",
        explanation: "No transactions are done, max profit = 0.",
      },
    ],
    constraints: [
      "1 <= prices.length <= 10^5",
      "0 <= prices[i] <= 10^4",
    ],
    testCases: [
      { input: "[7,1,5,3,6,4]", expected: "5", passed: false },
      { input: "[7,6,4,3,1]", expected: "0", passed: false },
      { input: "[2,4,1]", expected: "2", passed: false },
    ],
    templates: {
      python: `def maxProfit(prices):
    """
    Args:
        prices: List of integers representing stock prices
    
    Returns:
        Integer representing max profit
    """
    # Write your solution here
    pass`,
      javascript: `function maxProfit(prices) {
    // Args:
    //   prices: Array of integers
    // Returns:
    //   Integer max profit
    
    // Write your solution here
}`,
      java: `class Solution {
    public int maxProfit(int[] prices) {
        // Write your solution here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxProfit(vector<int>& prices) {
        // Write your solution here
        return 0;
    }
};`,
    },
  },

  // STRINGS - Easy
  {
    id: 3,
    title: "Longest Substring Without Repeating Characters",
    difficulty: "Medium",
    topic: "Strings",
    description:
      "Given a string s, find the length of the longest substring without repeating characters.",
    examples: [
      {
        input: 's = "abcabcbb"',
        output: "3",
        explanation: 'The answer is "abc", with the length of 3.',
      },
      {
        input: 's = "bbbbb"',
        output: "1",
        explanation: 'The answer is "b", with the length of 1.',
      },
      {
        input: 's = "pwwkew"',
        output: "3",
        explanation: 'The answer is "wke", with the length of 3.',
      },
    ],
    constraints: [
      "0 <= s.length <= 5 * 10^4",
      "s consists of English letters, digits, symbols and spaces.",
    ],
    testCases: [
      { input: '"abcabcbb"', expected: "3", passed: false },
      { input: '"bbbbb"', expected: "1", passed: false },
      { input: '"pwwkew"', expected: "3", passed: false },
    ],
    templates: {
      python: `def lengthOfLongestSubstring(s):
    """
    Args:
        s: String input
    
    Returns:
        Integer length of longest substring
    """
    # Write your solution here
    pass`,
      javascript: `function lengthOfLongestSubstring(s) {
    // Args:
    //   s: String input
    // Returns:
    //   Integer length
    
    // Write your solution here
}`,
      java: `class Solution {
    public int lengthOfLongestSubstring(String s) {
        // Write your solution here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int lengthOfLongestSubstring(string s) {
        // Write your solution here
        return 0;
    }
};`,
    },
  },

  // ARRAYS - Medium
  {
    id: 4,
    title: "Container With Most Water",
    difficulty: "Medium",
    topic: "Arrays",
    description:
      "You are given an integer array height of length n. There are n vertical lines drawn such that the two endpoints of the ith line are (i, 0) and (i, height[i]). Find two lines that together with the x-axis form a container, such that the container contains the most water.",
    examples: [
      {
        input: "height = [1,8,6,2,5,4,8,3,7]",
        output: "49",
        explanation: "The vertical lines are at index 1 and 8. Capacity = min(8,7) * (8-1) = 49.",
      },
      {
        input: "height = [1,1]",
        output: "1",
        explanation: "Capacity = min(1,1) * 1 = 1.",
      },
    ],
    constraints: [
      "n == height.length",
      "2 <= n <= 10^5",
      "0 <= height[i] <= 10^4",
    ],
    testCases: [
      { input: "[1,8,6,2,5,4,8,3,7]", expected: "49", passed: false },
      { input: "[1,1]", expected: "1", passed: false },
      { input: "[4,3,2,1,4]", expected: "16", passed: false },
    ],
    templates: {
      python: `def maxArea(height):
    """
    Args:
        height: List of integers
    
    Returns:
        Integer max area
    """
    # Write your solution here
    pass`,
      javascript: `function maxArea(height) {
    // Args:
    //   height: Array of integers
    // Returns:
    //   Integer max area
    
    // Write your solution here
}`,
      java: `class Solution {
    public int maxArea(int[] height) {
        // Write your solution here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int maxArea(vector<int>& height) {
        // Write your solution here
        return 0;
    }
};`,
    },
  },

  // ARRAYS - Medium
  {
    id: 5,
    title: "3Sum",
    difficulty: "Medium",
    topic: "Arrays",
    description:
      "Given an integer array nums, return all the triplets [nums[i], nums[j], nums[k]] such that i != j, i != k, and j != k, and nums[i] + nums[j] + nums[k] == 0. Notice that the solution set must not contain duplicate triplets.",
    examples: [
      {
        input: "nums = [-1,0,1,2,-1,-4]",
        output: "[[-1,-1,2],[-1,0,1]]",
        explanation: "The triplets sum to 0.",
      },
      {
        input: "nums = [0]",
        output: "[]",
        explanation: "Not enough elements for triplet.",
      },
    ],
    constraints: [
      "3 <= nums.length <= 3000",
      "-10^5 <= nums[i] <= 10^5",
    ],
    testCases: [
      { input: "[-1,0,1,2,-1,-4]", expected: "[[-1,-1,2],[-1,0,1]]", passed: false },
      { input: "[0]", expected: "[]", passed: false },
      { input: "[0,0,0]", expected: "[[0,0,0]]", passed: false },
    ],
    templates: {
      python: `def threeSum(nums):
    """
    Args:
        nums: List of integers
    
    Returns:
        List of triplets that sum to 0
    """
    # Write your solution here
    pass`,
      javascript: `function threeSum(nums) {
    // Args:
    //   nums: Array of integers
    // Returns:
    //   Array of triplets
    
    // Write your solution here
}`,
      java: `class Solution {
    public List<List<Integer>> threeSum(int[] nums) {
        // Write your solution here
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<int>> threeSum(vector<int>& nums) {
        // Write your solution here
        return vector<vector<int>>();
    }
};`,
    },
  },

  // STRINGS - Medium
  {
    id: 6,
    title: "Reverse String",
    difficulty: "Easy",
    topic: "Strings",
    description:
      "Write a function that reverses a string. The input string is given as an array of characters s.",
    examples: [
      {
        input: 's = ["h","e","l","l","o"]',
        output: '["o","l","l","e","h"]',
        explanation: "String is reversed in-place.",
      },
      {
        input: 's = ["H","a","n","n","a","h"]',
        output: '["h","a","n","n","a","H"]',
        explanation: "String is reversed.",
      },
    ],
    constraints: [
      "1 <= s.length <= 10^5",
      "s[i] is a printable ascii character.",
    ],
    testCases: [
      { input: '["h","e","l","l","o"]', expected: '["o","l","l","e","h"]', passed: false },
      { input: '["H","a","n","n","a","h"]', expected: '["h","a","n","n","a","H"]', passed: false },
    ],
    templates: {
      python: `def reverseString(s):
    """
    Args:
        s: List of characters
    
    Returns:
        None (modify in-place)
    """
    # Write your solution here
    pass`,
      javascript: `function reverseString(s) {
    // Args:
    //   s: Array of characters
    // Returns:
    //   None (modify in-place)
    
    // Write your solution here
}`,
      java: `class Solution {
    public void reverseString(char[] s) {
        // Write your solution here
    }
}`,
      cpp: `class Solution {
public:
    void reverseString(vector<char>& s) {
        // Write your solution here
    }
};`,
    },
  },

  // TREES - Medium
  {
    id: 7,
    title: "Binary Tree Inorder Traversal",
    difficulty: "Medium",
    topic: "Trees",
    description:
      "Given the root of a binary tree, return the inorder traversal of its nodes' values.",
    examples: [
      {
        input: "root = [1,null,2]",
        output: "[1,2]",
        explanation: "Inorder traversal of binary tree.",
      },
      {
        input: "root = []",
        output: "[]",
        explanation: "Empty tree.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 100].",
      "-100 <= Node.val <= 100",
    ],
    testCases: [
      { input: "[1,null,2]", expected: "[1,2]", passed: false },
      { input: "[]", expected: "[]", passed: false },
      { input: "[1]", expected: "[1]", passed: false },
    ],
    templates: {
      python: `# Definition for a binary tree node.
# class TreeNode:
#     def __init__(self, val=0, left=None, right=None):
#         self.val = val
#         self.left = left
#         self.right = right

def inorderTraversal(root):
    """
    Args:
        root: TreeNode root
    
    Returns:
        List of node values
    """
    # Write your solution here
    pass`,
      javascript: `/**
 * Definition for a binary tree node.
 * function TreeNode(val, left, right) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.left = (left===undefined ? null : left)
 *     this.right = (right===undefined ? null : right)
 * }
 */
function inorderTraversal(root) {
    // Write your solution here
}`,
      java: `/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode() {}
 *     TreeNode(int val) { this.val = val; }
 *     TreeNode(int val, TreeNode left, TreeNode right) {
 *         this.val = val;
 *         this.left = left;
 *         this.right = right;
 *     }
 * }
 */
class Solution {
    public List<Integer> inorderTraversal(TreeNode root) {
        // Write your solution here
        return new ArrayList<>();
    }
}`,
      cpp: `/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode() : val(0), left(nullptr), right(nullptr) {}
 *     TreeNode(int x) : val(x), left(nullptr), right(nullptr) {}
 *     TreeNode(int x, TreeNode *left, TreeNode *right) : val(x), left(left), right(right) {}
 * };
 */
class Solution {
public:
    vector<int> inorderTraversal(TreeNode* root) {
        // Write your solution here
        return vector<int>();
    }
};`,
    },
  },

  // LINKED LISTS - Easy
  {
    id: 8,
    title: "Merge Two Sorted Lists",
    difficulty: "Easy",
    topic: "Linked Lists",
    description:
      "You are given the heads of two sorted linked lists list1 and list2. Merge the two lists into one sorted list. The list should be made by splicing together the nodes of the two lists. Return the head of the merged linked list.",
    examples: [
      {
        input: "list1 = [1,2,4], list2 = [1,3,4]",
        output: "[1,1,2,3,4,4]",
        explanation: "Merged sorted list.",
      },
      {
        input: "list1 = [], list2 = []",
        output: "[]",
        explanation: "Both empty lists.",
      },
    ],
    constraints: [
      "The number of nodes in both lists is in the range [0, 50].",
      "-100 <= Node.val <= 100",
    ],
    testCases: [
      { input: "[1,2,4], [1,3,4]", expected: "[1,1,2,3,4,4]", passed: false },
      { input: "[], []", expected: "[]", passed: false },
      { input: "[0], []", expected: "[0]", passed: false },
    ],
    templates: {
      python: `# Definition for singly-linked list node.
# class ListNode:
#     def __init__(self, val=0, next=None):
#         self.val = val
#         self.next = next

def mergeTwoLists(list1, list2):
    """
    Args:
        list1: Head of first sorted list
        list2: Head of second sorted list
    
    Returns:
        Head of merged list
    """
    # Write your solution here
    pass`,
      javascript: `/**
 * Definition for singly-linked list node.
 * function ListNode(val, next = null) {
 *     this.val = (val===undefined ? 0 : val)
 *     this.next = (next===undefined ? null : next)
 * }
 */
function mergeTwoLists(list1, list2) {
    // Write your solution here
}`,
      java: `/**
 * Definition for singly-linked list node.
 * public class ListNode {
 *     int val;
 *     ListNode next;
 *     ListNode() {}
 *     ListNode(int val) { this.val = val; }
 *     ListNode(int val, ListNode next) { this.val = val; this.next = next; }
 * }
 */
class Solution {
    public ListNode mergeTwoLists(ListNode list1, ListNode list2) {
        // Write your solution here
        return null;
    }
}`,
      cpp: `/**
 * Definition for singly-linked list node.
 * struct ListNode {
 *     int val;
 *     ListNode *next;
 *     ListNode() : val(0), next(nullptr) {}
 *     ListNode(int x) : val(x), next(nullptr) {}
 *     ListNode(int x, ListNode *next) : val(x), next(next) {}
 * };
 */
class Solution {
public:
    ListNode* mergeTwoLists(ListNode* list1, ListNode* list2) {
        // Write your solution here
        return nullptr;
    }
};`,
    },
  },

  // GRAPHS - Medium
  {
    id: 9,
    title: "Number of Islands",
    difficulty: "Medium",
    topic: "Graphs",
    description:
      "Given an m x n 2D binary grid grid which represents a map of '1's (land) and '0's (water), return the number of islands. An island is surrounded by water and is formed by connecting adjacent lands horizontally or vertically.",
    examples: [
      {
        input: 'grid = [["1","1","1","1","0"],["1","1","0","1","0"],["1","1","0","0","0"],["0","0","1","0","0"]]',
        output: "1",
        explanation: "One large island.",
      },
      {
        input: 'grid = [["1","1","0","0","0"],["1","1","0","0","0"],["0","0","1","0","0"],["0","0","0","1","1"]]',
        output: "3",
        explanation: "Three islands.",
      },
    ],
    constraints: [
      "m == grid.length",
      "n == grid[i].length",
      "1 <= m, n <= 300",
      "grid[i][j] is '0' or '1'.",
    ],
    testCases: [
      { input: 'Multiple islands grid', expected: "3", passed: false },
      { input: 'Single island grid', expected: "1", passed: false },
    ],
    templates: {
      python: `def numIslands(grid):
    """
    Args:
        grid: List[List[str]] 2D grid
    
    Returns:
        Integer number of islands
    """
    # Write your solution here
    pass`,
      javascript: `function numIslands(grid) {
    // Args:
    //   grid: 2D array of strings
    // Returns:
    //   Integer number of islands
    
    // Write your solution here
}`,
      java: `class Solution {
    public int numIslands(char[][] grid) {
        // Write your solution here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int numIslands(vector<vector<char>>& grid) {
        // Write your solution here
        return 0;
    }
};`,
    },
  },

  // DYNAMIC PROGRAMMING - Medium
  {
    id: 10,
    title: "Climbing Stairs",
    difficulty: "Easy",
    topic: "Dynamic Programming",
    description:
      "You are climbing a staircase. It takes n steps to reach the top. Each time you can climb 1 or 2 steps. In how many distinct ways can you climb to the top?",
    examples: [
      {
        input: "n = 2",
        output: "2",
        explanation: "1. 1 step + 1 step, 2. 2 steps",
      },
      {
        input: "n = 3",
        output: "3",
        explanation: "1. 1 step + 1 step + 1 step, 2. 1 step + 2 steps, 3. 2 steps + 1 step",
      },
    ],
    constraints: ["1 <= n <= 45"],
    testCases: [
      { input: "2", expected: "2", passed: false },
      { input: "3", expected: "3", passed: false },
      { input: "5", expected: "8", passed: false },
    ],
    templates: {
      python: `def climbStairs(n):
    """
    Args:
        n: Integer number of stairs
    
    Returns:
        Integer number of ways
    """
    # Write your solution here
    pass`,
      javascript: `function climbStairs(n) {
    // Args:
    //   n: Integer
    // Returns:
    //   Integer number of ways
    
    // Write your solution here
}`,
      java: `class Solution {
    public int climbStairs(int n) {
        // Write your solution here
        return 0;
    }
}`,
      cpp: `class Solution {
public:
    int climbStairs(int n) {
        // Write your solution here
        return 0;
    }
};`,
    },
  },

  // ARRAYS - Hard
  {
    id: 11,
    title: "Median of Two Sorted Arrays",
    difficulty: "Hard",
    topic: "Arrays",
    description:
      "Given two sorted arrays nums1 and nums2 of size m and n respectively, return the median of the two sorted arrays. The overall run time complexity should be O(log (m+n)).",
    examples: [
      {
        input: "nums1 = [1,3], nums2 = [2]",
        output: "2.00000",
        explanation: "Sorted array = [1,2,3], median = 2",
      },
      {
        input: "nums1 = [1,2], nums2 = [3,4]",
        output: "2.50000",
        explanation: "Sorted array = [1,2,3,4], median = (2 + 3) / 2",
      },
    ],
    constraints: [
      "nums1.length == m",
      "nums2.length == n",
      "0 <= m <= 1000",
      "0 <= n <= 1000",
      "0 <= nums1[i], nums2[i] <= 2000",
    ],
    testCases: [
      { input: "[1,3], [2]", expected: "2.0", passed: false },
      { input: "[1,2], [3,4]", expected: "2.5", passed: false },
    ],
    templates: {
      python: `def findMedianSortedArrays(nums1, nums2):
    """
    Args:
        nums1: First sorted array
        nums2: Second sorted array
    
    Returns:
        Float median
    """
    # Write your solution here
    pass`,
      javascript: `function findMedianSortedArrays(nums1, nums2) {
    // Args:
    //   nums1: First array
    //   nums2: Second array
    // Returns:
    //   Float median
    
    // Write your solution here
}`,
      java: `class Solution {
    public double findMedianSortedArrays(int[] nums1, int[] nums2) {
        // Write your solution here
        return 0.0;
    }
}`,
      cpp: `class Solution {
public:
    double findMedianSortedArrays(vector<int>& nums1, vector<int>& nums2) {
        // Write your solution here
        return 0.0;
    }
};`,
    },
  },

  // STRINGS - Hard
  {
    id: 12,
    title: "Regular Expression Matching",
    difficulty: "Hard",
    topic: "Strings",
    description:
      "Given an input string s and a pattern p, implement regular expression matching with support for '.' and '*' where: '.' Matches any single character, '*' Matches zero or more of the preceding element.",
    examples: [
      {
        input: 's = "aa", p = "a"',
        output: "false",
        explanation: "Pattern does not match.",
      },
      {
        input: 's = "aa", p = "a*"',
        output: "true",
        explanation: "Pattern matches.",
      },
    ],
    constraints: [
      "1 <= s.length <= 20",
      "1 <= p.length <= 30",
      "s contains only lowercase English letters.",
      "p contains only lowercase English letters, '.', and '*'.",
    ],
    testCases: [
      { input: '"aa", "a"', expected: "false", passed: false },
      { input: '"aa", "a*"', expected: "true", passed: false },
      { input: '"ab", ".*"', expected: "true", passed: false },
    ],
    templates: {
      python: `def isMatch(s, p):
    """
    Args:
        s: String to match
        p: Pattern
    
    Returns:
        Boolean match result
    """
    # Write your solution here
    pass`,
      javascript: `function isMatch(s, p) {
    // Args:
    //   s: String to match
    //   p: Pattern
    // Returns:
    //   Boolean
    
    // Write your solution here
}`,
      java: `class Solution {
    public boolean isMatch(String s, String p) {
        // Write your solution here
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isMatch(string s, string p) {
        // Write your solution here
        return false;
    }
};`,
    },
  },

  // TREES - Hard
  {
    id: 13,
    title: "Serialize and Deserialize Binary Tree",
    difficulty: "Hard",
    topic: "Trees",
    description:
      "Serialization is the process of converting a data structure or object into a sequence of bits so that it can be stored in a file or memory buffer, or transmitted across a network connection link to be reconstructed later in the same or another computer environment. Design an algorithm to serialize and deserialize a binary tree.",
    examples: [
      {
        input: "root = [1,2,3,null,null,4,5]",
        output: '"1,2,3,null,null,4,5"',
        explanation: "Tree is serialized then deserialized.",
      },
    ],
    constraints: [
      "The number of nodes in the tree is in the range [0, 100].",
      "-100 <= Node.val <= 100",
    ],
    testCases: [
      { input: "[1,2,3,null,null,4,5]", expected: "[1,2,3,null,null,4,5]", passed: false },
      { input: "[]", expected: "[]", passed: false },
    ],
    templates: {
      python: `# Definition for a binary tree node.
# class TreeNode(object):
#     def __init__(self, x):
#         self.val = x
#         self.left = None
#         self.right = None

class Codec:
    def serialize(self, root):
        """Encodes a tree to a single string."""
        # Write your solution here
        pass
    
    def deserialize(self, data):
        """Decodes your encoded data to tree."""
        # Write your solution here
        pass`,
      javascript: `/**
 * Definition for a binary tree node.
 * function TreeNode(val) {
 *     this.val = val;
 *     this.left = this.right = null;
 * }
 */
var Codec = function() {
};
Codec.prototype.serialize = function(root) {
    // Write your solution here
};
Codec.prototype.deserialize = function(data) {
    // Write your solution here
};`,
      java: `/**
 * Definition for a binary tree node.
 * public class TreeNode {
 *     int val;
 *     TreeNode left;
 *     TreeNode right;
 *     TreeNode(int x) { val = x; }
 * }
 */
public class Codec {
    public String serialize(TreeNode root) {
        // Write your solution here
        return "";
    }
    public TreeNode deserialize(String data) {
        // Write your solution here
        return null;
    }
}`,
      cpp: `/**
 * Definition for a binary tree node.
 * struct TreeNode {
 *     int val;
 *     TreeNode *left;
 *     TreeNode *right;
 *     TreeNode(int x) : val(x), left(NULL), right(NULL) {}
 * };
 */
class Codec {
public:
    string serialize(TreeNode* root) {
        // Write your solution here
        return "";
    }
    TreeNode* deserialize(string data) {
        // Write your solution here
        return nullptr;
    }
};`,
    },
  },

  // HASH MAPS - Medium
  {
    id: 14,
    title: "Group Anagrams",
    difficulty: "Medium",
    topic: "Hash Maps",
    description:
      "Given an array of strings strs, group the anagrams together. You can return the answer in any order.",
    examples: [
      {
        input: 'strs = ["eat","tea","tan","ate","nat","bat"]',
        output: '[["bat"],["nat","tan"],["ate","eat","tea"]]',
        explanation: "Anagrams grouped together.",
      },
      {
        input: 'strs = [""]',
        output: '[[""]]',
        explanation: "Single empty string.",
      },
    ],
    constraints: [
      "1 <= strs.length <= 10^4",
      "0 <= strs[i].length <= 100",
      "strs[i] consists of lowercase English letters.",
    ],
    testCases: [
      { input: '["eat","tea","tan","ate","nat","bat"]', expected: "grouped", passed: false },
      { input: '[""]', expected: "[[]]", passed: false },
    ],
    templates: {
      python: `def groupAnagrams(strs):
    """
    Args:
        strs: List of strings
    
    Returns:
        List of grouped anagrams
    """
    # Write your solution here
    pass`,
      javascript: `function groupAnagrams(strs) {
    // Args:
    //   strs: Array of strings
    // Returns:
    //   Array of grouped anagrams
    
    // Write your solution here
}`,
      java: `class Solution {
    public List<List<String>> groupAnagrams(String[] strs) {
        // Write your solution here
        return new ArrayList<>();
    }
}`,
      cpp: `class Solution {
public:
    vector<vector<string>> groupAnagrams(vector<string>& strs) {
        // Write your solution here
        return vector<vector<string>>();
    }
};`,
    },
  },

  // STACKS - Medium
  {
    id: 15,
    title: "Valid Parentheses",
    difficulty: "Easy",
    topic: "Stacks",
    description:
      "Given a string s containing just the characters '(', ')', '{', '}', '[' and ']', determine if the input string is valid. An input string is valid if: every open bracket has a corresponding close bracket of the same type, and brackets are closed in the correct order.",
    examples: [
      {
        input: 's = "()"',
        output: "true",
        explanation: "Valid parentheses.",
      },
      {
        input: 's = "()[]{}"',
        output: "true",
        explanation: "Valid parentheses.",
      },
      {
        input: 's = "([)]"',
        output: "false",
        explanation: "Invalid - wrong order.",
      },
    ],
    constraints: [
      "1 <= s.length <= 10^4",
      's[i] is a parenthesis or English letter.',
    ],
    testCases: [
      { input: '"()"', expected: "true", passed: false },
      { input: '"()[]{}"', expected: "true", passed: false },
      { input: '"([)]"', expected: "false", passed: false },
    ],
    templates: {
      python: `def isValid(s):
    """
    Args:
        s: String of parentheses
    
    Returns:
        Boolean validity
    """
    # Write your solution here
    pass`,
      javascript: `function isValid(s) {
    // Args:
    //   s: String of parentheses
    // Returns:
    //   Boolean
    
    // Write your solution here
}`,
      java: `class Solution {
    public boolean isValid(String s) {
        // Write your solution here
        return false;
    }
}`,
      cpp: `class Solution {
public:
    bool isValid(string s) {
        // Write your solution here
        return false;
    }
};`,
    },
  },
];

// Group questions by difficulty for easy filtering
export const questionsByDifficulty = {
  Easy: DSA_QUESTIONS.filter((q) => q.difficulty === "Easy"),
  Medium: DSA_QUESTIONS.filter((q) => q.difficulty === "Medium"),
  Hard: DSA_QUESTIONS.filter((q) => q.difficulty === "Hard"),
};

// Group questions by topic for filtering
export const questionsByTopic = DSA_QUESTIONS.reduce((acc, question) => {
  if (!acc[question.topic]) {
    acc[question.topic] = [];
  }
  acc[question.topic].push(question);
  return acc;
}, {});

// Get unique topics
export const TOPICS = [...new Set(DSA_QUESTIONS.map((q) => q.topic))];
