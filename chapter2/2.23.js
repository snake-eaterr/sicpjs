import { head, is_null, tail } from "sicp";

list(1, list(2, list(3, 4)))

[1, [[2, [[3, [4, null]], null]], null]]

//                      [1 | * ]
//                           |
//                       [ * | null ]
//                         |
//                     [ * | null ]
//                       |   
//                   [ 2 | * ]
//                         |
//                     [ 3 | * ]
//                           |
//                        [4 | null]





/* 
list
|-- 1
|-- list



*/

function for_each(func, list) {
    if (is_null(list)) {
        return true;
    }
    func(head(list));
    return for_each(func, tail(list));
}