import { Component, OnInit } from '@angular/core';
import { Itodo } from '../../models/todo';
import { TodoService } from '../../services/todo.service';
import { SnackabarService } from '../../services/snackabar.service';
import { MatDialog, MatDialogConfig } from '@angular/material/dialog';
import { GetConfirmComponent } from '../get-confirm/get-confirm.component';

@Component({
  selector: 'app-todo-list',
  templateUrl: './todo-list.component.html',
  styleUrls: ['./todo-list.component.scss']
})
export class TodoListComponent implements OnInit {

   todosArr : Array<Itodo> = []
  
constructor(
    private _todoService : TodoService,
    private _snackBar : SnackabarService,
    private _matdialog : MatDialog

  ) { }

  ngOnInit(): void {
    this.fetchTodo()
 
    
}

fetchTodo(){
   this._todoService.fetchTodos()
    .subscribe({
      next:data=> {
        this.todosArr=data
      }
    })
}


onRemove(id: string){
  let config = new MatDialogConfig()
  config.width = '450px'
  config.disableClose = true;
  config.data =`Are you sure, you want to remove the todo with id ${id}?`
   let matRef = this._matdialog.open(GetConfirmComponent, config)
   matRef.afterClosed()
   .subscribe(res => {
    if(res){
      this._todoService.removeTodo(id).subscribe({
        next : res => {
          this._snackBar.openSnackBar(res.msg);
        },
        error : err => {
          this._snackBar.openSnackBar(err.msg);
        }
      })
    }
   })
  }

  onTodoEdit(todo : Itodo){
    console.log(todo);
    this._todoService.editTodoSub$.next(todo)
  }
}




