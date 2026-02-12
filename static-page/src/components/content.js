const story = [
  "Once upon a time, there were three little pigs who decided it was time to build homes of their own.",
  "The first pig built his house out of straw because it was quick and easy.",
  "The second pig built his house out of sticks, thinking it would be strong enough.",
  "The third pig worked very hard and built his house out of bricks.",
  "One day, a big bad wolf came along and blew down the straw house with ease.",
  "The wolf then blew down the stick house just as quickly.",
  "When the wolf tried to blow down the brick house, he failed no matter how hard he tried.",
  "The wolf ran away, and the three pigs lived safely together in the brick house."
];

story.forEach(text => {
  const paragraph = document.createElement("p");
  paragraph.textContent = text;
  document.body.appendChild(paragraph);
});