function isPalindrome(str) {
  const cleaned = str.toLowerCase().replace(/[^a-z0-9]/g, "");
  const reversed = cleaned.split("").reverse().join("");
  return cleaned === reversed;
}
console.log(isPalindrome("madam"));  
console.log(isPalindrome("bob"));    
console.log(isPalindrome("kayak")); 
console.log(isPalindrome("hello")); 