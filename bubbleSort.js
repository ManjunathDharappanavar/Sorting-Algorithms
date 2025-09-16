const bubble = (arr) => {
    console.log("Before bubble Sorting: ",arr);
    const n = arr.length;
    for(let i = 0; i<=n-2; i++){
        for(let j = 0; j<=n-2-i; j++){            
            if(arr[j+1] < arr[j]){
                swap(arr, j, j+1)        
            }
        }
    }

    console.log("bubble sorted:",arr);
    return arr;
}

const swap = (arr, i,j)=>{    
    let temp = arr[i];
    arr[i] = arr[j];
    arr[j] = temp;
}
// bubble([23, 11, 2, 35])


function getArr(){
    const array = document.getElementById('arrInput').value.split(',').map(Number);
    console.log('dom array: ',array)
    const newArr = bubble(array);
    let row = "";
    newArr.forEach(val =>{
        row += `<td>${val}</td>`;
    })
    document.getElementById('t').innerHTML = row;
}