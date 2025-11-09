let main = document.getElementById('main')

async function movie(){
    const response = await fetch('https://dummyjson.com/recipes')
    const data = await response.json()
    console.log(data);
  
   main.innerHTML = '';
   data.recipes.forEach(item => {
    main.innerHTML += `  
<div class="card" onclick="openDetail(${item.id})">
      <img src="${item.image}" alt="">
        <h4>${item.name}</h4>
</div>

    `
   }); 


}
function openDetail(id){
    window.location.href = `details.html?id=${id}`
}

movie()







