# RottenAppleAngular
Actividad Sumativa 3: Consumiendo API Rest
 
## Tecnologías
- Angular
- TypeScript
- Bootstrap
- HTML
- CSS
- Reactive Forms
- Sweet Alert
- json-server
 
## Instalación
```bash
npm install
```

## Ejecución
```bash
ng serve
```

## Ejecución Docker
```bash
docker compose up --build -d
```

## Detener y eliminar contenedores Docker
```bash
docker compose down
```


## Datos de prueba
Usuario para pruebas (contiene productos en el carrito y un pedido de ejemplo):  
**prueba@micorreo.cl**  
**Prueba123**  


## Datos consumidos
- **CarritoService**
    - url: http://localhost:3000/carritos
    - Consumo de los carritos de compra.
- **PedidoService**
    - url: http://localhost:3000/pedidos
    - Consumo de los pedidos.
- **ProductoService**
    - url: http://localhost:3000/productos
    - url: http://localhost:3000/categorias
    - lectura de los productos y categorías.
- **UsuarioService**
    - url: http://localhost:3000/usuarios
    - url: http://localhost:3000/usuarios_vip
    - Consumo de los usuarios y usuarios vip.
- **Auth**
    - sin url, llama servicions de UsuarioService.


## TO-DO
- Actualizar documentación.
- Actualizar pruebas unitarias.


## Autor
Belén Guerrero A.
