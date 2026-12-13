const CategoryList = (props) => {

    const { isPanding, data, error} = props

    if (isPanding) return <h1>Loading ....</h1>
    if (error) return <h1>Error ...</h1>
    if (!data?.length) return <p>No Product available</p>

    return (
        <div className='grid grid-cols-2 gap-5 mx-5'>
            {data?.map((item) => (
                <div className='card bg-red-600 py-3'>
                    <div className='text-xl text-pink-800'>{item?.name}</div>
                    <div className='text-4xl text-amber-600 py-2'>{item?.icon}</div>
                </div>
            ))}
        </div>
    )
}

export default CategoryList