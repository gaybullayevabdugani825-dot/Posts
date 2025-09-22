const elPostList = document.querySelector(".js-posts-list");


const handleRenderPosts = (arr) => {
  elPostList.innerHTML = "";
  for (let post of arr) {
    let newLi = document.createElement("li");
    let newTitle = document.createElement("h3");
    let newBody = document.createElement("p");

    newTitle.textContent = post.title;
    newBody.textContent = post.body;

    newLi.append(newTitle, newBody);
    elPostList.append(newLi);
  }
};


async function getPosts() {
  try {
    const req = await fetch("https://jsonplaceholder.typicode.com/posts");
    const res = await req.json();
    console.log(res);
    handleRenderPosts(res);
  } catch (err) {
    console.log("Xatolik:", err);
  }
}

getPosts();
