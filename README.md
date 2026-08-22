# ViajeSeguro

Plataforma de movilidad para conectar pasajeros y conductores mediante viajes seguros en Suchiapa, Chiapas.

> Proyecto académico/integrador en evolución. Este repositorio contiene el frontend web del ecosistema ViajeSeguro.

## Demo

[Ver aplicación desplegada](https://viaje-seguro-sandy.vercel.app)

## Ecosistema del proyecto

- [Aplicación móvil del pasajero](https://github.com/Edward-uri/ViajeseguroApp)
- [Backend REST](https://github.com/Edward-uri/ViajeseguroBackend)
- [Aplicación del conductor](https://github.com/Edward-uri/viajeSeguroConductor)
- [Servicio de cálculo de rutas](https://github.com/Edward-uri/CalcularRutaServices)
- [Panel web](https://github.com/Edward-uri/ViajeseguroPanelWeb)

## Tecnologías

- JavaScript
- Vite
- Tailwind CSS
- HTML
- CSS

## Funcionalidades

La plataforma está orientada a la gestión de viajes y contempla el ecosistema completo de movilidad:

- experiencia para pasajeros;
- operación para conductores;
- autenticación y gestión de usuarios;
- consumo de servicios REST;
- cálculo y gestión de rutas;
- separación entre frontend, backend y clientes móviles.

## Ejecución local

### Requisitos

- Node.js 18 o superior
- npm

### Instalación

```bash
git clone https://github.com/Edward-uri/VIAJESEGURO.git
cd VIAJESEGURO
npm install
npm run dev
```

La aplicación estará disponible en la URL indicada por Vite, normalmente `http://localhost:5173`.

## Estructura

```
src/                 # Código fuente de la aplicación
index.html           # Punto de entrada
package.json         # Dependencias y scripts
tailwind.config.js   # Configuración de Tailwind
vite.config.js       # Configuración de Vite
```

## Estado del proyecto

El frontend se encuentra desplegado y forma parte de un ecosistema mayor de movilidad. Algunas funcionalidades dependen de los servicios y repositorios relacionados.

## Autor

Eduardo Uriel Chavez Diaz

- GitHub: [@Edward-uri](https://github.com/Edward-uri)
