import { Injectable } from '@angular/core';
import { InventoryItem } from '../models/inventory-item';

@Injectable({
  providedIn: 'root'
})
export class InventoryService {

    // TO DO: Send API Request to Inventory Service
    getInventoryItems(): InventoryItem[] {
        return [
            {
                id: 1,
                name: "test",
                description: "test",
                quantity: 1
            }
        ]
    }
}