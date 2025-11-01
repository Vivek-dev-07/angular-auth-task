import { Component, OnInit } from '@angular/core';
import { ItemStore } from '../../stores/item.store';
import { AuthService } from '../../services/auth.service';

@Component({
  selector: 'app-list',
  templateUrl: './list.component.html',
  styleUrls: ['./list.component.scss'],
  providers: [ItemStore]
})
export class ListComponent implements OnInit {

  items$ = this.itemStore.items$;
  loading$ = this.itemStore.loading$;
  error$ = this.itemStore.error$;

  constructor(
    private itemStore: ItemStore,
    private auth: AuthService
  ) {}

  ngOnInit() {
    this.itemStore.loadItems();
  }

  logout() {
    this.auth.logout();
  }
}
