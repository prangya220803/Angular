import { Component,Input,Output,EventEmitter } from '@angular/core';

import {Parentcomponent} from '../parentcomponent/parentcomponent';

@Component({
  selector: 'app-childcomponent',
  imports: [],
  templateUrl: './childcomponent.html',
  styleUrl: './childcomponent.css'
})
export class Childcomponent {
  //this is for parent to child communication
     @Input() userData:any;
     ngOnInit() {
      if ( !this.userData ) {
        console.error('No user data provided!');
      }
     }
//this is for child to parent communication
     @Output() notifyParent :EventEmitter<string> = new EventEmitter<string>();

     sendNotification()
     {
      const message="Hello Parent, this is your child";
      this.notifyParent.emit(message);
     }
}
