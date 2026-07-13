import { Injectable } from "@angular/core";

import { HttpClient } from "@angular/common/http";
import { map, Observable } from "rxjs";

import { ProductoData, CategoriaData } from "./modelos";

@Injectable({
  providedIn: 'root'
})
export class ProductoService {
	private readonly urlCategorias = 'http://localhost:3000/categorias';
	private readonly urlProductos = 'http://localhost:3000/productos';

	constructor(
		private readonly http: HttpClient
	) {}

	obtenerProductos(): Observable<ProductoData[]> {
		return this.http.get<ProductoData[]>(this.urlProductos);
	}

	obtenerProductoPorSlug(slug: string): Observable<ProductoData | null> {
		return this.http.get<ProductoData[]>(`${this.urlProductos}?slug=${slug}`).pipe(
			map(productos => productos[0] ?? null)
		)
	}

	obtenerProductosPorCategoria(categoria_id: string): Observable<ProductoData[] | null> {
		return this.http.get<ProductoData[]>(`${this.urlProductos}?category_id=${categoria_id}`).pipe(
			map(productos => productos ?? null)
		)
	}
	
	
	
	obtenerCategorias(): Observable<CategoriaData[]> {
		return this.http.get<CategoriaData[]>(this.urlCategorias);
	}

	obtenerCategoriaPorSlug(slug:string): Observable<CategoriaData | null> {
		return this.http.get<CategoriaData[]>(`${this.urlCategorias}?slug=${slug}`).pipe(
			map(categorias => categorias[0] ?? null)
		)
	}

	obtenerCategoriaPorId(categoria_id: string): Observable<CategoriaData | null> {
		return this.http.get<CategoriaData[]>(`${this.urlCategorias}?id=${categoria_id}`).pipe(
			map(categorias => categorias[0] ?? null)
		)
	}
}
