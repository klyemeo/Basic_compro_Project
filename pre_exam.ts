function sumEvenNumbers(number:number[]){
    let  sum = 0;
    for(let i = 0 ; i < number.length ; i++){
        if(number[i]%2 === 0){
            sum += number[i];
            
        }
    }return sum ;
}


const nums1: number[] = [1, 2, 3, 4, 5, 6]; 
const nums2: number[] = [1, 3, 5];          

console.log(sumEvenNumbers(nums1));
console.log(sumEvenNumbers(nums2));


--------------------  Q 2 -------------------------------------


interface Product {
  name:String,
  price:number,
  inStock:boolean
}


function getAvailableProducts(products: Product[]) {
  return products.filter((x)=>x.inStock == true).map((x)=> x.name) ; 
}


const inventory: Product[] = [
  { name: "Laptop", price: 25000, inStock: true },
  { name: "Mouse", price: 500, inStock: false },
  { name: "Keyboard", price: 1200, inStock: true }
];

console.log(getAvailableProducts(inventory)); 



----------------- Q 3 ----------------------------------

interface Warrior {
  name: string;
  weapons: string[];
}

function upgradeWeapons(warrior: Warrior) {
  for(let i = 0 ; i < warrior.weapons.length ; i++ ){
    warrior.weapons[i] = "Epic " + warrior.weapons[i];
  }
  return warrior ; 
}

// Test case
const warrior1: Warrior = {
  name: "Arthur",
  weapons: ["Sword", "Shield", "Spear"]
};

console.log(upgradeWeapons(warrior1));



---------------------- Q 4 -----------------------


interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

function calculateTotal(cart: CartItem[]) {
    let sum = 0;
  for (let i = 0 ; i < cart.length; i++){
    if(cart[i].quantity >= 3){
        sum += (cart[i].price*cart[i].quantity)*0.9;
    }else {
        sum += cart[i].price*cart[i].quantity ; 
    } 
  }return sum ;
}

// Test cases
const myCart: CartItem[] = [
  { name: "Pen", price: 10, quantity: 5 },       // เข้าเงื่อนไขลด 10%: (10 * 5) * 0.9 = 45
  { name: "Notebook", price: 50, quantity: 2 },  // ไม่ลดราคา: 50 * 2 = 100
  { name: "Eraser", price: 5, quantity: 4 }      // เข้าเงื่อนไขลด 10%: (5 * 4) * 0.9 = 18
];

console.log(calculateTotal(myCart)); 
// ผลลัพธ์ที่คาดหวัง: 163 (45 + 100 + 18)

--------------------------------- Q 5 -----------------------------------------


interface StudentRecord {
  name: string;
  scores: number[]; 
}

function getTopStudents(students: StudentRecord[]){
    let temp:number[] = []; 
    let list:String[] = [];
  for(let x= 0 ; x <  students.length; x++){temp[x] = 0 ; }
  for (let i = 0 ; i < students.length; i++){
    for(let k = 0 ; k < students[i].scores.length ; k ++){
        temp[i] += students[i].scores[k];
    }
    temp[i] = temp[i]/students[i].scores.length ; 
    if(temp[i]>=85){list.push(students[i].name) ; }
  }return list ; 
}


const classroom: StudentRecord[] = [
  { name: "Alice", scores: [80, 85, 90] },    // ค่าเฉลี่ย = 85 (ผ่าน)
  { name: "Bob", scores: [70, 60, 65] },      // ค่าเฉลี่ย = 65 (ไม่ผ่าน)
  { name: "Charlie", scores: [100, 95, 75] }  // ค่าเฉลี่ย = 90 (ผ่าน)
];

console.log(getTopStudents(classroom));




