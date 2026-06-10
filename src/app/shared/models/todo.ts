
export interface Itodo {
     todoItem: string;
     todoId: string;
}

export interface ItodoRes<T> {
     msg: string
     data: T
}