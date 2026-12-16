let paragraph: string= "Java is a popular programming language. Java is used for web development, mobile applications, and more.";
let index=paragraph.indexOf("Java");
let indexCount: number=0;
while (index !== -1) {
    console.log(index);
    indexCount++;
    index = paragraph.indexOf("Java", index + 1);
}
console.log(`Index count: ${indexCount}`)
