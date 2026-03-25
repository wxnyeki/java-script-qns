let str = "hello"

if (str.length >= 1) {
    let newStr = str[str.length - 1] + str.slice(1, str.length - 1) + str[0]
    console.log(newStr)
}