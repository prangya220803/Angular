import { Component } from '@angular/core';
import { Childcomponent } from '../childcomponent/childcomponent';

@Component({
  selector: 'app-parentcomponent',
  imports: [Childcomponent],
  templateUrl: './parentcomponent.html',
  styleUrl: './parentcomponent.css'
})
export class Parentcomponent {
   user = {
       name: 'Prangya',
       age: 22,
   };

   //this is for @output decorator
   receiveNotification(message: string) {
    console.log('received from child:', message);
    alert(`Received from child: ${message}`);
   }
}
