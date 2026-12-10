import { Controller, Get, Query } from '@nestjs/common';
import { CotizadorService } from './cotizador.service';

/**
 * CONTROLADOR DE REPORTES - COTIZADOR
 *
 * Este controlador maneja todos los endpoints relacionados con el análisis
 * de cotizaciones y visualizaciones del sistema de marcos/molduras.
 *
 * Los datos provienen de una tabla de "visualizaciones" que registra cada vez
 * que un cliente interactúa con el cotizador en línea.
 */
@Controller('cotizador')
export class CotizadorController {
  constructor(private readonly cotizadorService: CotizadorService) {}

  /**
   * GET /cotizador/visualizaciones
   *
   * 📊 REPORTE: HISTORIAL DETALLADO DE COTIZACIONES
   *
   * ¿Qué hace?
   * - Obtiene el historial completo de todas las cotizaciones realizadas
   * - Cada registro representa una vez que un cliente usó el cotizador
   *
   * ¿Qué información proporciona?
   * - Lista paginada de cotizaciones individuales
   * - Detalles por cotización: cliente, tipo de producto, colección, moldura, medidas
   * - Fechas de cuando se realizó cada cotización
   * - Total de cotizaciones realizadas
   *
   * 📈 Utilidad para el cliente:
   * - Ver actividad detallada de cotizaciones
   * - Identificar patrones de uso por fechas
   * - Analizar comportamiento individual de clientes
   * - Filtrar por períodos específicos
   */
  @Get('visualizaciones')
  async findAll(
    @Query('size') size: number = 10,
    @Query('page') page: number = 1,
    @Query('dateStart') dateStart?: string,
    @Query('dateEnd') dateEnd?: string,
    @Query('orderBy') orderBy: 1 | -1 = 1,
  ) {
    return this.cotizadorService.findAll({
      size,
      page,
      dateStart,
      dateEnd,
      orderBy,
    });
  }

  /**
   * GET /cotizador/top-colecciones
   *
   * 📊 REPORTE: COLECCIONES MÁS POPULARES
   *
   * ¿Qué hace?
   * - Analiza todas las cotizaciones y cuenta cuántas veces se cotizó cada colección
   * - Ordena las colecciones por popularidad (más cotizadas primero)
   *
   * ¿Qué información proporciona?
   * - Ranking de colecciones más consultadas/cotizadas
   * - Número de cotizaciones por colección
   * - Solo incluye tipos: marco-armado, barra, caja
   *
   * 📈 Utilidad para el cliente:
   * - Identificar qué colecciones generan más interés
   * - Optimizar inventario basado en demanda
   * - Enfocar marketing en colecciones populares
   * - Detectar tendencias de mercado
   */
  @Get('top-colecciones')
  async getTopColecciones(
    @Query('dateStart') dateStart?: string,
    @Query('dateEnd') dateEnd?: string,
    @Query('orderBy') orderBy: 1 | -1 = 1,
  ) {
    return this.cotizadorService.getTopColecciones({
      dateStart,
      dateEnd,
      orderBy,
    });
  }

  /**
   * GET /cotizador/top-molduras
   *
   * 📊 REPORTE: MOLDURAS MÁS COTIZADAS
   *
   * ¿Qué hace?
   * - Cuenta cuántas veces se cotizó cada moldura específica
   * - Genera ranking de molduras por popularidad
   *
   * ¿Qué información proporciona?
   * - Lista de molduras más demandadas
   * - Frecuencia de cotización por moldura
   * - Solo incluye tipos: marco-armado, barra, caja
   *
   * 📈 Utilidad para el cliente:
   * - Identificar molduras estrella del negocio
   * - Gestión eficiente de stock de molduras
   * - Decisiones de compra de materiales
   * - Análisis de preferencias de clientes
   */
  @Get('top-molduras')
  async getTopMolduras(
    @Query('dateStart') dateStart?: string,
    @Query('dateEnd') dateEnd?: string,
    @Query('orderBy') orderBy: 1 | -1 = 1,
  ) {
    return this.cotizadorService.getTopMolduras({
      dateStart,
      dateEnd,
      orderBy,
    });
  }

  /**
   * GET /cotizador/top-cartulina
   *
   * 📊 REPORTE: MOLDURAS MÁS POPULARES EN CARTULINA
   *
   * ¿Qué hace?
   * - Filtra solo cotizaciones de tipo "cartulina"
   * - Cuenta qué molduras se usan más en este tipo específico
   *
   * ¿Qué información proporciona?
   * - Ranking de molduras específicamente para cartulina
   * - Frecuencia de uso por moldura en productos de cartulina
   *
   * 📈 Utilidad para el cliente:
   * - Análisis especializado del segmento cartulina
   * - Optimización de inventario por tipo de producto
   * - Identificar oportunidades en nicho de cartulina
   */
  @Get('top-cartulina')
  async getTopMoldurasCartulina(
    @Query('dateStart') dateStart?: string,
    @Query('dateEnd') dateEnd?: string,
    @Query('orderBy') orderBy: 1 | -1 = 1,
  ) {
    return this.cotizadorService.getTopMoldurasCartulina({
      dateStart,
      dateEnd,
      orderBy,
    });
  }

  /**
   * GET /cotizador/top-tipos
   *
   * 📊 REPORTE: TIPOS DE PRODUCTOS MÁS COTIZADOS
   *
   * ¿Qué hace?
   * - Agrupa todas las cotizaciones por tipo de producto
   * - Cuenta cuántas cotizaciones recibió cada tipo
   * - Ordena por popularidad descendente
   *
   * ¿Qué información proporciona?
   * - Ranking de tipos de productos más demandados
   * - Distribución de interés por categoría de producto
   * - Volumen de cotizaciones por tipo
   *
   * 📈 Utilidad para el cliente:
   * - Entender qué productos generan más interés
   * - Enfocar esfuerzos comerciales en tipos populares
   * - Identificar oportunidades de crecimiento
   * - Análisis de demanda por categoría
   *
   * Ejemplo de tipos comunes:
   * - marco-armado: Marcos completos listos para montar
   * - barra: Barras individuales para marcos
   * - cartulina: Productos con cartulina/matboard
   * - caja: Marcos tipo caja o shadow box
   */
  @Get('top-tipos')
  async getTopTipos(
    @Query('dateStart') dateStart?: string,
    @Query('dateEnd') dateEnd?: string,
    @Query('orderBy') orderBy: 1 | -1 = 1,
  ) {
    return this.cotizadorService.getTopTipos({
      dateStart,
      dateEnd,
      orderBy,
    });
  }

  @Get('top-clientes')
  async getTopClientes(
    @Query('dateStart') dateStart?: string,
    @Query('dateEnd') dateEnd?: string,
    @Query('orderBy') orderBy: 1 | -1 = 1,
  ) {
    return this.cotizadorService.getTopClientes({
      dateStart,
      dateEnd,
      orderBy,
    });
  }

  /**
   * GET /cotizador/top-medida-cartulina
   *
   * 📊 REPORTE: COLECCIONES MÁS POPULARES EN CARTULINA
   *
   * ¿Qué hace?
   * - Filtra específicamente cotizaciones de tipo "cartulina"
   * - Cuenta qué colecciones se prefieren para este tipo
   *
   * ¿Qué información proporciona?
   * - Ranking de colecciones usadas en productos de cartulina
   * - Análisis específico del segmento cartulina
   *
   * 📈 Utilidad para el cliente:
   * - Especialización en análisis de cartulina
   * - Optimización de oferta por tipo de producto
   */
  @Get('top-medida-cartulina')
  async getTopColeccionesCartulina(
    @Query('dateStart') dateStart?: string,
    @Query('dateEnd') dateEnd?: string,
    @Query('orderBy') orderBy: 1 | -1 = 1,
  ) {
    return this.cotizadorService.getTopColeccionesCartulina({
      dateStart,
      dateEnd,
      orderBy,
    });
  }
}
