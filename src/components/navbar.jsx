import { useState } from "react";
import { NavLink , useNavigate } from "react-router-dom"
import { IoIosArrowDropdown, IoIosArrowDropup } from "react-icons/io";
import "./navbar.css"

function NavBar(){

    const[showAdminDropdown, setShowAdminDropdown] = useState(false);
    const[showProductDropdown, setShowProductDropdown] = useState(false);

    const navigate = useNavigate();

    // LOGGING OUT
    async function handleLogout(){

          const token = localStorage.getItem('access-token');

          // Logging out
          try{
            const response = await fetch( `${import.meta.env.VITE_STITCHES_API_URL}/auth/admin/logout`,{
                 method: 'POST',
                 headers: {
                    'Authorization': `Bearer ${token}`,
                    'Content-Type': 'application/json'
                 }
              })
            

            if (response.ok){
              console.log("Successfully logged out from server");
            }else {
              console.warn("Server logout failed");
            }
        
          } catch(error){
             console.error("Error during logout:", error)
          }

          localStorage.removeItem('access-token');
          localStorage.removeItem('admin-id');
          navigate("/admin_login")
     };

    return(

        <div className="navbar_cont">

            <div className="navbar_links">

                {/* DASHBOARD */}
                <NavLink to="/">Dashboard</NavLink>


                {/* ADMIN DROPDOWN */}
                <div className="admin_dropdown">

                    <button 
                          className="admin_drop_btn"
                          onClick={() => setShowAdminDropdown(!showAdminDropdown)}

                        >Admin 
                        
                        {showAdminDropdown ? <IoIosArrowDropup/> : <IoIosArrowDropdown/>}

                    </button>

                    {showAdminDropdown && (

                        <div className="admin_dropdown-content">

                            <NavLink 
                                to="/admin_settings"
                                onClick={() => setShowAdminDropdown(false)}

                                >Admin Settings

                            </NavLink>

                            <NavLink 
                                to="/register_new_admin"
                                onClick={() => setShowAdminDropdown(false)}

                                >Register New Admin
                            </NavLink>

                            <NavLink 
                                to="/admin_list" 
                                onClick={() => setShowAdminDropdown(false)}

                                >Admin List
                            </NavLink>
                        </div>
                    )}       
                </div>

                {/* PRODUCTS */}
                <div className="products_dropdown_cont">

                    {/* Product Button */}
                     <button 
                          className="admin_drop_btn"
                          onClick={() => setShowProductDropdown(!showProductDropdown)}

                        >Products 
                        
                        {showProductDropdown ? <IoIosArrowDropup/> : <IoIosArrowDropdown/>}

                    </button>

                    {/* Product list */}
                    {showProductDropdown && (

                        <NavLink 
                                to="/product_list" 
                                onClick={() => setShowProductDropdown(false)}

                                >Product List
                        </NavLink>

                    )}
                </div>

                {/* LOGOUT BUTTON */}
                <button onClick={handleLogout}>Logout</button>
                
            </div>

        </div>
    )
}

export default NavBar