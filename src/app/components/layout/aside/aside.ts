import { Component, OnInit } from '@angular/core';
import { MenuItem } from 'primeng/api';
import { PanelMenu } from 'primeng/panelmenu';

@Component({
  selector: 'app-aside',
  standalone: true,
  imports: [PanelMenu],
  templateUrl: './aside.html',
  styleUrl: './aside.css'
})
export class Aside implements OnInit {
  items: MenuItem[] | undefined;

  ngOnInit() {
    this.items = [
      {
        label: 'Menú y Cocina',
        icon: 'pi pi-book',
        items: [
          {
            label: 'Categoria',
            icon: 'pi pi-tags',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['category/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['category/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['category/update/:id'] }
            ]
          },
          {
            label: 'Plato',
            icon: 'pi pi-bookmark',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['dish/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['dish/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['dish/update/:id'] }
            ]
          },
          {
            label: 'Ingrediente',
            icon: 'pi pi-apple',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['ingredient/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['ingredient/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['ingredient/update/:id'] }
            ]
          },
          {
            label: 'PlatoIngrediente',
            icon: 'pi pi-link',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['dishingredient/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['dishingredient/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['dishingredient/update/:id'] }
            ]
          }
        ]
      },
      {
        label: 'Pedidos y Mesas',
        icon: 'pi pi-shopping-cart',
        items: [
          {
            label: 'Mesa',
            icon: 'pi pi-table',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['table/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/table/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['/update/table'] }
            ]
          },
          {
            label: 'Pedido',
            icon: 'pi pi-list',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['/order/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/order/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['/order/update'] }
            ]
          },
          {
            label: 'DetallePedido',
            icon: 'pi pi-bars',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['/orderdetail/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/orderdetail/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['/orderdetail/update'] }
            ]
          }
        ]
      },
      {
        label: 'Delivery',
        icon: 'pi pi-send',
        items: [
          {
            label: 'Domicilio',
            icon: 'pi pi-home',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['/home/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/home/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['/home/update'] }
            ]
          },
          {
            label: 'Repartidor',
            icon: 'pi pi-user',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['/dealer/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/dealer/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['/dealer/update'] }
            ]
          }
        ]
      },
      {
        label: 'Promociones y Pagos',
        icon: 'pi pi-wallet',
        items: [
          {
            label: 'Promocion',
            icon: 'pi pi-percentage',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['/promotion/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/promotion/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['/promotion/update'] }
            ]
          },
          {
            label: 'Pago',
            icon: 'pi pi-credit-card',
            items: [
              { label: 'Mostrar', icon: 'pi pi-eye', routerLink: ['/payment/show'] },
              { label: 'Crear', icon: 'pi pi-plus', routerLink: ['/payment/create'] },
              { label: 'Actualizar', icon: 'pi pi-pencil', routerLink: ['/paymetn/update'] }
            ]
          }
        ]
      }
    ];
  }
}
