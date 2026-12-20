import { Component, OnInit } from '@angular/core';
import { FilterpipeService } from '../../serivces/filterpipe.service'
import { Iproduct } from '../../model/productinterface';

@Component({
  selector: 'app-product',
  templateUrl: './product.component.html',
  styleUrls: ['./product.component.scss']
})
export class ProductComponent implements OnInit {
  products: Iproduct[] = []

  constructor(private _productArr: FilterpipeService) {
    this.products = this._productArr.getProducts();
  }

  filteredProducts: Iproduct[] = []
  searchProduct: string = '';
  searchCategory: string[] = [];
  selectedCategory: string = '';

  ngOnInit(): void {
    let category = this.products.map(prd => prd.category)
    console.log(category)
    this.searchCategory = [...new Set(category)]
  }


  onSearch(eve: Event) {
    let value = (eve.target as HTMLInputElement).value
    this.searchProduct = value
  }

  onChangeCategory(eve: Event) {
    let category = (eve.target as HTMLInputElement).value
    console.log(category)
    this.selectedCategory = category
  }
}
