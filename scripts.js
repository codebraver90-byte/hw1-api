let Joke={
   
    fetchJoke:function(){

    fetch("https://v2.jokeapi.dev/joke/Programming?type=twopart&amp;safe-mode")
    
        .then(function(response){
            if(!response.ok){
                alert("No joke found");
                return;
            }
            
            return response.json()
        })
            .then((data)=>this.displayjoke(data)
            )
            
        


},
displayjoke:function(data){
    const{setup}=data;
    const{delivery}=data;
    
    document.querySelector(".joke1").innerHTML=setup;
    document.querySelector(".joke2").innerHTML=delivery;}}
    Joke.fetchJoke();
    Joke.displayjoke();