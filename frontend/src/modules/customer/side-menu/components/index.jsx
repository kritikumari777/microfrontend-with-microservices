import React, { useState } from 'react'
import SideMenu from './SideMenu'
import { Button } from '../../../../shared/ui/Button'

const Menu = () => {
  const [openMenu, setOpenMenu] = useState(false)
  return (
    <div className='relative'>
      <Button
        type='button'
        text="📄"
        onClick={() => setOpenMenu(!openMenu)}
        className="absolute top-0 right-0 btn btn-success"
      />
      {openMenu && <SideMenu/>}
    </div>
  )
}

export default Menu