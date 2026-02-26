import { Component, inject } from '@angular/core';
import { InventoryService } from '../services/inventory.service';
import { InventoryItem } from '../models/inventory-item';

@Component({
  selector: 'app-inventory',
  imports: [],
  templateUrl: './inventory.html',
  styleUrl: './inventory.css',
})
export class Inventory {
  private inventoryService = inject(InventoryService);
  public inventoryItems: InventoryItem[] = this.inventoryService.getInventoryItems();
}
