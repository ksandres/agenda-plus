import { HttpInterceptorFn } from '@angular/common/http';
import { inject, Injectable } from '@angular/core';
import { AuthService } from '../services/auth.service'; 


export const tokenInterceptor: HttpInterceptorFn = (req, next) => {
  const auth = inject(AuthService);
  const token = auth.getToken();

  if (token) {
    const clonar = req.clone({
      setHeaders: {
        Authorization: `Bearer ${token}`
      },
    });
    return next(clonar);
  }

  return next(req);
};
