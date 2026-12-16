
import { HttpInterceptorFn, HttpResponse } from '@angular/common/http';
import { tap } from 'rxjs';

export const perfMonInterceptor: HttpInterceptorFn = (req, next) => {

  // 1. Capture request start time
  const startTime = Date.now();

  // 2. Forward the HTTP request
  return next(req).pipe(

    // 3. Capture the HTTP response
    tap(event => {

      if (event instanceof HttpResponse) {

        // 4. Calculate execution time
        const endTime = Date.now();

        const executionTime = endTime - startTime;

        // 5. Display details in console
        console.log(
          `${req.method} ${req.urlWithParams} completed in ${executionTime} ms`
        );

      }

    })

  );

};
