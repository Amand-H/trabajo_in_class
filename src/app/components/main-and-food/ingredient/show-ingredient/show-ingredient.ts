import { Component } from '@angular/core';
import { TableModule } from 'primeng/table';
import { CommonModule } from '@angular/common';
import { IngredientI } from '../../../../models/ingredient';
import { ButtonModule } from 'primeng/button';
import {  RouterModule } from '@angular/router';





@Component({
  selector: 'app-show-ingredient',
  imports: [TableModule, CommonModule,ButtonModule, RouterModule],
  templateUrl: './show-ingredient.html',
  styleUrl: './show-ingredient.css'
})
export class ShowIngredient {
  ingredients: IngredientI[] = [
    {
      id: 1,
      name: 'manzana',
      description: 'fruta',
      status: 'ACTIVE'
    },
    {
      id: 2,
      name: 'tomate',
      description: 'verdura',
      status: 'ACTIVE'
    },
    {
      id: 3,
      name: 'pera',
      description: 'fruta',
      status: 'ACTIVE'
    }
  ];
routerLink: any;
  

  



}
