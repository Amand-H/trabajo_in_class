import { Routes } from '@angular/router';
import { ShowCategory } from './components/main-and-food/category/show-category/show-category';
import { CreateCategory } from './components/main-and-food/category/create-category/create-category';
import { UpdateCategory } from './components/main-and-food/category/update-category/update-category';

// Dish
import { ShowDish } from './components/main-and-food/dish/show-dish/show-dish';
import { CreateDish } from './components/main-and-food/dish/create-dish/create-dish';
import { UpdateDish } from './components/main-and-food/dish/update-dish/update-dish';

// Ingredient
import { ShowIngredient } from './components/main-and-food/ingredient/show-ingredient/show-ingredient';
import { CreateIngredient } from './components/main-and-food/ingredient/create-ingredient/create-ingredient';
import { UpdateIngredient } from './components/main-and-food/ingredient/update-ingredient/update-ingredient';

// DishIngredient
import { ShowDishingredient } from './components/main-and-food/dishingredient/show-dishingredient/show-dishingredient';
import { CreateDishingredient } from './components/main-and-food/dishingredient/create-dishingredient/create-dishingredient';
import { UpdateDishingredient } from './components/main-and-food/dishingredient/update-dishingredient/update-dishingredient';

// Table
import { ShowTable } from './components/orders-and-tables/table/show-table/show-table';
import { CreateTable } from './components/orders-and-tables/table/create-table/create-table';
import { UpdateTable } from './components/orders-and-tables/table/update-table/update-table';

// Order
import { ShowOrder } from './components/orders-and-tables/order/show-order/show-order';
import { CreateOrder } from './components/orders-and-tables/order/create-order/create-order';
import { UpdateOrder } from './components/orders-and-tables/order/update-order/update-order';

// OrderDetail
import { ShowOrderdetail } from './components/orders-and-tables/orderdetail/show-orderdetail/show-orderdetail';
import { CreateOrderdetail } from './components/orders-and-tables/orderdetail/create-orderdetail/create-orderdetail';
import { UpdateOrderdetail } from './components/orders-and-tables/orderdetail/update-orderdetail/update-orderdetail';

// dealer

import { ShowDealer } from './components/delivery/dealer/show-dealer/show-dealer';
import { CreateDealer } from './components/delivery/dealer/create-dealer/create-dealer';
import { UpdateDealer } from './components/delivery/dealer/update-dealer/update-dealer';

// home

import { ShowHome } from './components/delivery/home/show-home/show-home';
import { CreateHome } from './components/delivery/home/create-home/create-home';
import { UpdateHome } from './components/delivery/home/update-home/update-home';

// Promotion

import { ShowPromotion } from './components/promotions-and-payments/promotion/show-promotion/show-promotion';
import { CreatePromotion } from './components/promotions-and-payments/promotion/create-promotion/create-promotion';
import { UpdatePromotion } from './components/promotions-and-payments/promotion/update-promotion/update-promotion';

// Payment

import { ShowPayment } from './components/promotions-and-payments/payment/show-payment/show-payment';
import { CreatePayment } from './components/promotions-and-payments/payment/create-payment/create-payment';
import { UpdatePayment } from './components/promotions-and-payments/payment/update-payment/update-payment';
// Componentes principales de cada sección

// Puedes agregar más componentes para mesa, pedido, domicilio, repartidor, promociones, pagos, etc.

export const routes: Routes = [
  // Categorías

  { path: 'category/show', component: ShowCategory },
  { path: 'category/create', component: CreateCategory },
  { path: 'category/update/:id', component: UpdateCategory },

  // Platos
 
  { path: 'dish/show', component: ShowDish},
  { path: 'dish/create', component: CreateDish},
  { path: 'dish/update/:id', component: UpdateDish },

  // Ingredientes
  
  { path: 'ingredient/show', component: ShowIngredient },
  { path: 'ingredient/create', component: CreateIngredient },
  { path: 'ingredient/update/:id', component: UpdateIngredient },

  // Plato-Ingrediente
 
  { path: 'dishingredient/show', component: ShowDishingredient},
  { path: 'dishingredient/create', component: CreateDishingredient },
  { path: 'dishingredient/update/:id', component: UpdateDishingredient },
  


  // Table
  
  { path: 'table/show', component: ShowTable },
  { path: 'table/create', component: CreateTable },
  { path: 'table/update/:id', component: UpdateTable },

  // Order
 
  { path: 'order/show', component: ShowOrder },
  { path: 'order/create', component: CreateOrder },
  { path: 'order/update/:id', component: UpdateOrder },

  // OrderDetail
  
  { path: 'order-detail/show', component: ShowOrderdetail },
  { path: 'order-detail/create', component: CreateOrderdetail },
  { path: 'order-detail/update/:id', component: UpdateOrderdetail },

  // Delivery
  
  { path: 'dealer/show', component: ShowDealer },
  { path: 'dealer/create', component: CreateDealer },
  { path: 'dealer/update/:id', component: UpdateDealer },

  // DeliveryPerson
 
  { path: 'home/show', component: ShowHome },
  { path: 'home/create', component: CreateHome },
  { path: 'home/update/:id', component: UpdateHome },

  // Promotion
  
  { path: 'promotion/show', component: ShowPromotion },
  { path: 'promotion/create', component: CreatePromotion },
  { path: 'promotion/update/:id', component: UpdatePromotion },

  // Payment

  { path: 'payment/show', component: ShowPayment },
  { path: 'payment/create', component: CreatePayment },
  { path: 'payment/update/:id', component: UpdatePayment },


];

