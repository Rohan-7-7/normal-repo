function add(a,b){
    sum =a+b
    return sum
}

function sub(a,b){
    diff =a-b
    return diff
}

function sub(a,b){
    if(!(a>b)) throw new Error("A should be greater than B");
    return a-b
}

function mul(a,b){
    if(a<0) throw new Error("A should be greater than 0");
    product=a*b
    return product
}

add(2,5)
add(4,5)
add(10,5)
add(5,10)
sub(6,10)
mul(7,8)
mul(6,9)
