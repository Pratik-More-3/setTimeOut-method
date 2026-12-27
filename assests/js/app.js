function snackBar(msg,icon){
    swal.fire({
        title:msg,
        icon:icon,
        timer:3000,

    })

}
// hrcall

function hrcall(){
    setTimeout(()=>{
        let success=Math.random() >= .5
        if(success){
            console.log(`candidate is shortlisted for 1st round`)
            firstRound()
        }else{
            console.log(`Loooking for a candidate`)
        }

    },1000);

}

// first round

function firstRound(){
    setTimeout(()=>{
        let success = Math.random() >= .5
        if(success){
            console.log(`candidate is shortlisted for 2 round`)
            secondRound();
        }else{
            console.log(`candidate is very poor in basics`)
        }
    },900);
}
// second round

function secondRound(){
    setTimeout(()=>{
        let success = Math.random() >=.5
        if(success){
            console.log(`candidate is shortlisted for 3 round`)
            thirdRound()
        }else{
            console.log(`candidate is not able write thee code`)
        }
    },800)
}

// third Round 

function thirdRound(){
    setTimeout(()=>{
    let success = Math.random() >=.5
    if(success){
        snackBar(`Got a Job`,'success')
    }else{
        console.log(`candidate is not able to explain his/her project`)
    }
    },700)
}
hrcall()


