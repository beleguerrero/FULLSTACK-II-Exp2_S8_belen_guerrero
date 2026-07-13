
import { ValidatorFn,AbstractControl, ValidationErrors } from "@angular/forms";

import { getAniosFecha } from "../utils/form-util";

export function passValidator(): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value || '';

    if(!valor) {
      return null;
    }

    const regex_pass   = /^(?=.*[A-Z])(?=.*\d).+$/

    const pass_valida = regex_pass.test(valor);

    if(pass_valida) {
      return null;
    }

    return {
      pass_valida: true
    };
  }
}

export function edadMinimaValidator(edadMinima: number): ValidatorFn {
  return (control: AbstractControl): ValidationErrors | null => {
    const valor = control.value;

    if(!valor) {
      return null;
    }
  
    if(getAniosFecha(valor) >= edadMinima) {
      return null;
    }

    return {
      edad_minima_valida: {
        valor: edadMinima,
      }
    };
  };
}

export function passIgualesValidator(pass: string, re_pass: string): ValidatorFn {
  return (formulario: AbstractControl): ValidationErrors | null => {
    const pass$ = formulario.get(pass)?.value;
    const re_pass$ = formulario.get(re_pass)?.value;

    if(!pass$ || !re_pass$) {
      return null;
    }

    return pass$ === re_pass$ ? null : { pass_iguales_valida: true };
  };
}
