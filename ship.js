export default class Ship {
  constructor(length) {
    this.length = length;
    this.hitCount = 0;
    this.sunkStatus = false;
  }

  hit() {
    if (this.hitCount < this.length) {
      this.hitCount++;
    }
  }

  isSunk() {
    if (this.hitCount === this.length) {
      return (this.sunkStatus = true);
    }
    return (this.sunkStatus = false);
  }
}
