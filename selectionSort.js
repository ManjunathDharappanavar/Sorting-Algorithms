function selectionSort(arr){
    console.log(arr);
    
    n = arr.length;
    let min = 0;
    for(let i = 0; i<=n-2; i++){
        min = i;
        for(let j = i+1; j<=n-1; j++){
            if(arr[j]<arr[min]){
                min = j;
            }
        }

        let temp = arr[i];
        arr[i] = arr[min];
        arr[min] = temp;
    }

    console.log('sorted array:',arr);
    return arr;
}


function getArr(){
    const array = document.getElementById('arrInput').value.split(',').map(Number);
    console.log('dom array: ',array)
    const newArr = selectionSort(array);
    let row = "";
    newArr.forEach(val =>{
        row += `<td>${val}</td>`;
    })
    document.getElementById('t').innerHTML = row;
}