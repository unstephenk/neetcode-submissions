func isAnagram(s string, t string) bool {
// Add the letters to a map
// Increment if the letters already exist
// Take the next string and decrement from the map
// If the letter is not present, return false

dupMap := make(map[rune]int, len(s))

// This part always gets me. Check to make sure the strings are equal
if len(s) != len(t) {
    return false
}

for _, chars := range s {
    dupMap[chars]++
}

for _, chars := range t {
    if _, isPresent := dupMap[chars]; isPresent && dupMap[chars] > 0 {
        dupMap[chars]--
    } else {
        return false
    }
}

return true

}
