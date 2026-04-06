import { PipeTransform, Injectable, BadRequestException } from '@nestjs/common';
import { TSchema } from '@sinclair/typebox';
import { TypeCompiler } from '@sinclair/typebox/compiler';

@Injectable()
export class TypeBoxValidationPipe implements PipeTransform {
  constructor(private schema: TSchema) {}

  transform(value: any) {
    const check = TypeCompiler.Compile(this.schema);
    const isValid = check.Check(value);

    if (!isValid) {
      const errors = [...check.Errors(value)];
      throw new BadRequestException({
        message: 'Validation failed',
        errors: errors.map(e => ({ path: e.path, message: e.message })),
      });
    }
    return value;
  }
}
