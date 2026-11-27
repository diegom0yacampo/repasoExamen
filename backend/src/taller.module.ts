import { Module } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Granja } from './granjas/entities/granja.entity';
import { Cosecha } from './cosechas/entities/cosecha.entity';
import { CrearListarController } from './cosechas/crear-listar/controller';
import { CrearListarService } from './cosechas/crear-listar/service';
import { CrearListarRepository } from './cosechas/crear-listar/repository';
import { EliminarController } from './cosechas/eliminar/controller';
import { EliminarService } from './cosechas/eliminar/service';
import { EliminarRepository } from './cosechas/eliminar/repository';
import { ModificarKilosController } from './cosechas/modificar-kilos/controller';
import { ModificarKilosService } from './cosechas/modificar-kilos/service';
import { ModificarKilosRepository } from './cosechas/modificar-kilos/repository';
import { TrasladarController } from './cosechas/trasladar/controller';
import { TrasladarService } from './cosechas/trasladar/service';
import { TrasladarRepository } from './cosechas/trasladar/repository';
import { ConsultarGranjaController } from './granjas/consultar/controller';
import { ConsultarGranjaService } from './granjas/consultar/service';
import { ConsultarGranjaRepository } from './granjas/consultar/repository';

@Module({
  imports: [TypeOrmModule.forFeature([Granja, Cosecha])],
  controllers: [CrearListarController, EliminarController, ModificarKilosController, TrasladarController, ConsultarGranjaController],
  providers: [CrearListarService, EliminarService, ModificarKilosService, TrasladarService, ConsultarGranjaService, CrearListarRepository, EliminarRepository, ModificarKilosRepository, TrasladarRepository, ConsultarGranjaRepository]
})
export class TallerModule {}