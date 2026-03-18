import { Routes } from '@angular/router';
import { Home } from './Component/home/home';
import { Interpolation } from './databinding/interpolation/interpolation';
import { Attribute } from './databinding/attribute/attribute';
import { Class } from './databinding/class/class';
import { Style } from './databinding/style/style';
import { EventBinding } from './event-binding/event-binding';
import { TwoWayBinding } from './databinding/two-way/two-way';
import { PropertyBinding } from './databinding/property/property';
import { ProductsList } from './products/products-list/products-list';
import { ProductDetails } from './products/product-details/product-details';
import { SuppliersList } from './components/suppliers-list/suppliers-list';
import { SupplierDetails } from './Component/supplier-details/supplier-details';

export const routes: Routes = [
    { path: 'home', component: Home},
    { path: 'interpolation', component: Interpolation},
    { path: 'property-binding', component: PropertyBinding},
    { path: 'event-binding', component: EventBinding},
    { path: 'two-way', component: TwoWayBinding},
    { path: 'attribute', component: Attribute},
    { path: 'class', component: Class},
    { path: 'style', component: Style},
    { path: '', redirectTo: 'home', pathMatch: 'full'},
    { path: 'product-list', component: ProductsList },
    { path: 'product-list/:id/product-details', component: ProductDetails },
    { path: 'suppliers', component: SuppliersList },
    { path: 'suppliers/:id', component: SupplierDetails }
];