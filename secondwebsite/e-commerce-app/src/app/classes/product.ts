export class Product {
    constructor(
        public id: number,
        public name: string,
        public description?: string,
        public isActive?: boolean,
        public price?: number,
        public stockUnits?: number,
        public imageName?: string
    ) { }
}

