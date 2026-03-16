export const multiColumnBound=(columns: string[])=>{
         let columnquery="";
         if(columns.length===1){
            return "("+columns[0]+")";
         }else if(columnquery.length===0){
            return "";
         }else{
            columns.reduce((acc,curr)=>{
                return acc+", "+curr;
            }, "(")
        }

        columnquery+")\n";
        return columnquery;
    }