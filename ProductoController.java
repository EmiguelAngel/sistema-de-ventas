package com.sistemaventas.backend.controller;

import com.sistemaventas.backend.entity.Producto;
import com.sistemaventas.backend.dto.request.ProductoRequest;
import com.sistemaventas.backend.service.ProductoService;
import jakarta.validation.Valid;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import java.math.BigDecimal;
import java.util.List;
import java.util.Optional;

@RestController
@RequestMapping("/api/productos")
@CrossOrigin(origins = "http://localhost:4200")
public class ProductoController {
    
    @Autowired
    private ProductoService productoService;
    
    // GET /api/productos - Obtener todos los productos
    @GetMapping
    public ResponseEntity<List<Producto>> obtenerTodosLosProductos() {
        try {
            List<Producto> productos = productoService.obtenerTodosLosProductos();
            return ResponseEntity.ok(productos);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // GET /api/productos/{id} - Obtener producto por ID
    @GetMapping("/{id}")
    public ResponseEntity<Producto> obtenerProductoPorId(@PathVariable Integer id) {
        try {
            Optional<Producto> producto = productoService.buscarPorId(id);
            if (producto.isPresent()) {
                return ResponseEntity.ok(producto.get());
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // POST /api/productos - Crear nuevo producto (USANDO FACTORY PATTERN)
    @PostMapping
    public ResponseEntity<?> crearProducto(@Valid @RequestBody ProductoRequest productoRequest) {
        try {
            Producto nuevoProducto = productoService.crearProducto(productoRequest);
            return ResponseEntity.status(HttpStatus.CREATED).body(nuevoProducto);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error interno del servidor");
        }
    }
    
    // PUT /api/productos/{id} - Actualizar producto (USANDO FACTORY PATTERN)
    @PutMapping("/{id}")
    public ResponseEntity<?> actualizarProducto(@PathVariable Integer id, 
                                               @Valid @RequestBody ProductoRequest productoRequest) {
        try {
            Producto productoActualizado = productoService.actualizarProducto(id, productoRequest);
            return ResponseEntity.ok(productoActualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error interno del servidor");
        }
    }
    
    // DELETE /api/productos/{id} - Eliminar producto
    @DeleteMapping("/{id}")
    public ResponseEntity<?> eliminarProducto(@PathVariable Integer id) {
        try {
            boolean eliminado = productoService.eliminarProducto(id);
            if (eliminado) {
                return ResponseEntity.ok().body("Producto eliminado correctamente");
            } else {
                return ResponseEntity.notFound().build();
            }
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error interno del servidor");
        }
    }
    
    // GET /api/productos/categoria/{categoria} - Buscar por categoría
    @GetMapping("/categoria/{categoria}")
    public ResponseEntity<List<Producto>> obtenerProductosPorCategoria(@PathVariable String categoria) {
        try {
            List<Producto> productos = productoService.buscarPorCategoria(categoria);
            return ResponseEntity.ok(productos);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // GET /api/productos/buscar?descripcion=texto - Buscar por descripción
    @GetMapping("/buscar")
    public ResponseEntity<List<Producto>> buscarPorDescripcion(@RequestParam String descripcion) {
        try {
            List<Producto> productos = productoService.buscarPorDescripcion(descripcion);
            return ResponseEntity.ok(productos);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // GET /api/productos/con-stock - Productos con stock disponible
    @GetMapping("/con-stock")
    public ResponseEntity<List<Producto>> obtenerProductosConStock() {
        try {
            List<Producto> productos = productoService.buscarProductosConStock();
            return ResponseEntity.ok(productos);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // GET /api/productos/stock-bajo?cantidad=10 - Productos con stock bajo
    @GetMapping("/stock-bajo")
    public ResponseEntity<List<Producto>> obtenerProductosConStockBajo(@RequestParam(defaultValue = "10") Integer cantidad) {
        try {
            List<Producto> productos = productoService.buscarProductosConStockBajo(cantidad);
            return ResponseEntity.ok(productos);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // PUT /api/productos/{id}/stock - Actualizar stock del producto
    @PutMapping("/{id}/stock")
    public ResponseEntity<?> actualizarStock(@PathVariable Integer id, 
                                           @RequestBody StockUpdateRequest request) {
        try {
            Producto productoActualizado = productoService.actualizarStock(id, request.getNuevaCantidad());
            return ResponseEntity.ok(productoActualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error interno del servidor");
        }
    }
    
    // PUT /api/productos/{id}/reducir-stock - Reducir stock (para ventas)
    @PutMapping("/{id}/reducir-stock")
    public ResponseEntity<?> reducirStock(@PathVariable Integer id, 
                                        @RequestBody StockUpdateRequest request) {
        try {
            Producto productoActualizado = productoService.reducirStock(id, request.getCantidad());
            return ResponseEntity.ok(productoActualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error interno del servidor");
        }
    }
    
    // PUT /api/productos/{id}/aumentar-stock - Aumentar stock (para compras)
    @PutMapping("/{id}/aumentar-stock")
    public ResponseEntity<?> aumentarStock(@PathVariable Integer id, 
                                         @RequestBody StockUpdateRequest request) {
        try {
            Producto productoActualizado = productoService.aumentarStock(id, request.getCantidad());
            return ResponseEntity.ok(productoActualizado);
        } catch (RuntimeException e) {
            return ResponseEntity.status(HttpStatus.BAD_REQUEST)
                    .body("Error: " + e.getMessage());
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error interno del servidor");
        }
    }
    
    // GET /api/productos/categorias - Obtener todas las categorías
    @GetMapping("/categorias")
    public ResponseEntity<List<String>> obtenerCategorias() {
        try {
            List<String> categorias = productoService.obtenerCategorias();
            return ResponseEntity.ok(categorias);
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(null);
        }
    }
    
    // GET /api/productos/demo-factory - Demostrar Factory Pattern
    @GetMapping("/demo-factory")
    public ResponseEntity<String> demostrarFactoryPattern() {
        try {
            productoService.demostrarFactoryPattern();
            return ResponseEntity.ok("Demostración del Factory Pattern ejecutada. Revisa los logs de la consola.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error en la demostración: " + e.getMessage());
        }
    }
    
    // GET /api/productos/demo-observer - Demostrar Observer Pattern
    @GetMapping("/demo-observer")
    public ResponseEntity<String> demostrarObserverPattern() {
        try {
            productoService.demostrarObserverPattern();
            return ResponseEntity.ok("Demostración del Observer Pattern ejecutada. Revisa los logs de la consola.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error en la demostración: " + e.getMessage());
        }
    }
    
    // GET /api/productos/demo-patrones - Demostrar ambos patrones
    @GetMapping("/demo-patrones")
    public ResponseEntity<String> demostrarAmbosPatrones() {
        try {
            productoService.demostrarAmbosPatrones();
            return ResponseEntity.ok("Demostración de ambos patrones ejecutada. Revisa los logs de la consola.");
        } catch (Exception e) {
            return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR)
                    .body("Error en la demostración: " + e.getMessage());
        }
    }
    
    // Clases internas para requests
    public static class StockUpdateRequest {
        private Integer nuevaCantidad;
        private Integer cantidad;
        
        public StockUpdateRequest() {}
        
        public StockUpdateRequest(Integer nuevaCantidad, Integer cantidad) {
            this.nuevaCantidad = nuevaCantidad;
            this.cantidad = cantidad;
        }
        
        public Integer getNuevaCantidad() { return nuevaCantidad; }
        public void setNuevaCantidad(Integer nuevaCantidad) { this.nuevaCantidad = nuevaCantidad; }
        
        public Integer getCantidad() { return cantidad; }
        public void setCantidad(Integer cantidad) { this.cantidad = cantidad; }
    }
}