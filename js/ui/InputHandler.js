// InputHandler.js - listens for clicks on piece elements and delegates to a callback
export class InputHandler {

    static bindPieceClick(callback){

        document.addEventListener("click",e=>{
            if(!e.target.classList.contains("piece"))
                return;

            const id = parseInt(e.target.dataset.id);
            callback(id);
        });
    }

}