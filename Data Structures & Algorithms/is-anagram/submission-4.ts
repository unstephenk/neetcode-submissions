class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {
        // Step 1: Different lengths can never be anagrams
        if (s.length !== t.length) {
            return false;
        }

        // Step 2: Create a frequency map
        const charCount = new Map<string, number>();

        // Count characters in s
        for (const char of s) {
            charCount.set(char, (charCount.get(char) || 0) + 1);
        }

        // Subtract counts using t
        for (const char of t) {
            const count = charCount.get(char);

            // Character doesn't exist or count already used up
            if (!count) {
                return false;
            }

            charCount.set(char, count - 1);
        }

        return true;
    }
}
