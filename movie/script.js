document.addEventListener('DOMContentLoaded', function() {
     //selecting the list
    const list=document.querySelector('#movie-list ul ');
//const forms=document.forms//if multiple forms are available

//deleting the movie 
list.addEventListener("click",function(e){
    if(e.target.className ==='delete'){
        const li=e.target.parentElement;
        li.parentNode.removeChild(li);
    }


//updating the movie
    if (e.target.classList.contains('Update')) {
            const li = e.target.parentElement;
            const movieName = li.querySelector('.name');
            const currentName = movieName.textContent;

            const newName = prompt("Enter the new movie name:", currentName);

            if (newName && newName.trim() !== "") {
                movieName.textContent = newName.trim();
            } else {
                alert("Movie name cannot be empty!");
            }
        }
    })

//adding the movie 
const addMovieform=document.forms['add-movie'];
addMovieform.addEventListener('submit',function(e){
    e.preventDefault();
    //targetting the value of the input field
    const value=addMovieform.querySelector('input[type="text"]').value;
     //checking if the input field is empty

     if(!value){        
            alert("Please enter a movie name");
            return;
        }      

    //creating elements 
    const li=document.createElement('li')
    const movieName=document.createElement('span')
    const updateBtn=document.createElement('span')
    const deleteBtn=document.createElement('span')
   
    //adding content
    
    movieName.textContent= value;
    deleteBtn.textContent='Delete';
    updateBtn.textContent='Update';
    //adding classes
    movieName.classList.add('name')
    updateBtn.classList.add('Update')
    deleteBtn.classList.add('delete')
    //appending to the document
    
    li.appendChild(movieName)
    li.appendChild(updateBtn)
    li.appendChild(deleteBtn)
    
    list.appendChild(li)
    //clearing the input field after adding the movie

    addMovieform.reset()

})
})

