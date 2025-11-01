import { Injectable } from '@angular/core';
import { ComponentStore } from '@ngrx/component-store';
import { Observable, tap, switchMap, catchError } from 'rxjs';
import { of } from 'rxjs';
import { ItemsService, Item } from '../services/items.service';

interface ItemState {
  items: Item[];
  loading: boolean;
  error: string | null;
}

@Injectable()
export class ItemStore extends ComponentStore<ItemState> {
  constructor(private itemsService: ItemsService) {
    super({ items: [], loading: false, error: null });
  }

  // Selectors
  readonly items$ = this.select(state => state.items);
  readonly loading$ = this.select(state => state.loading);
  readonly error$ = this.select(state => state.error);

  // Updaters
  readonly setLoading = this.updater((state, loading: boolean) => ({
    ...state,
    loading
  }));

  readonly setItems = this.updater((state, items: Item[]) => ({
    ...state,
    items,
    loading: false,
    error: null
  }));

  readonly setError = this.updater((state, error: string) => ({
    ...state,
    error,
    loading: false
  }));

  // Effects
  readonly loadItems = this.effect((trigger$: Observable<void>) =>
    trigger$.pipe(
      tap(() => this.setLoading(true)),
      switchMap(() =>
        this.itemsService.getItems().pipe(
          tap(items => this.setItems(items)),
          catchError(error => {
            this.setError(error.message || 'Failed to load items');
            return of([]);
          })
        )
      )
    )
  );
}