class Solution {
    /**
     * @param {string} s
     * @param {string} t
     * @return {boolean}
     */
    isAnagram(s: string, t: string): boolean {

        if(s.length !== t.length) return false

        const sMap = new Map<string, number>();

        for(const char of s){
            sMap.set(char, (sMap.get(char) ?? 0) + 1)
        }

        for(const char of t){
            const count = sMap.get(char);

            if(count === undefined) return false

            if(!count) return false

            sMap.set(char, count - 1)
        }

        return true;
    }
}
