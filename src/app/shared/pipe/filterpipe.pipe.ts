import { Pipe, PipeTransform } from '@angular/core';
import { Iproduct } from '../model/productinterface';

@Pipe({
  name: 'filterpipe'
})
export class FilterpipePipe implements PipeTransform {

  transform(value: Iproduct[], searchProduct: string, selectedCategory: string) {
    if (!searchProduct && !selectedCategory) {
      return value
    }

    if (searchProduct && !selectedCategory) {
      value = value.filter(p => p.name.toLowerCase().includes(searchProduct.toLowerCase()))
      return value
    }
    if (!searchProduct && selectedCategory) {
      value = value.filter(p => p.category.toLowerCase() === selectedCategory.toLowerCase())
      return value
    }
    else {
      value = value.filter(p => p.name.toLowerCase().includes(searchProduct.toLowerCase()) && p.category.toLowerCase() === selectedCategory.toLowerCase())
      return value
    }
  }

}
