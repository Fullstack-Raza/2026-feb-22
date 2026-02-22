class student {
    constructor(naam, roll){
        this.naam = naam;
        this.roll = roll;
    }
    introduce(){
        return this.naam + " " + this.roll
    }
}

let s1 = new student("raza",23);
s1.introduce();
