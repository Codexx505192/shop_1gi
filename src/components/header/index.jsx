import { Input } from "../Input";

export default function Header(){
    return(
        <header>
            <div className="header_top">
                   <div className="header_top_itm">
                    <div className="lctn">
                      <img src="./img/lctn.png" alt="" />
                    </div>
                      
                      <p className="txt">
                        Казань
                      </p>

                      <p className="txt">
                        Адреса магазинов
                      </p>

                      <p className="txt">
                        Работа у нас
                      </p>
                    </div> 
            </div>

             <div className="header_bottom">
                    <div className="header_bottom_left">
                        <div className="header_logo">
                        <img src="./img/logo.svg" alt="" />
                    </div>
                  
                  <Input/>

                    <div className="btn_headr">
                      <div className="ctlg">
                        <img src="./img/catalog.png" alt="" />
                      </div>

                         <a  href="#" className="header_txt">
                            Каталог
                         </a>
                    </div>
                    </div>

                    <div className="header_bottom_rigth">
                        <div className="user_block">
                        <div className="hdr_user">
                        <img src="./img/hdr_usr.png" alt="" />
                       </div>

                        <a href="#" className="lnk_header">
                           Войти
                        </a>
                        </div>


                    <div className="favoriter_block">
                      <div className="favorite_icon">
                        <img src="./img/fvrt_icon.png" alt="" />
                      </div>
                         
                        <p className="header_txt2">
                            Избранное
                        </p>
                    </div>


                    <div className="basket_btn">
                     <div className="baskt_icn">
                        <img src="./img/basket_icon.png" alt="" />
                     </div>

                        <button  className="btn_favorites">
                            Корзина
                        </button>
                    </div>
                    </div>

                </div> 
        </header>
    )
}