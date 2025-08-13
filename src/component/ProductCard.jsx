

export default function ProductCard({el}) {
  return (
    <div className="card bg-black shadow-sm p-5" key={el.id}>
              <figure>
                <img
                  src={el.image}
                  alt="Shoes"
                  className="object-contain h-[400px] w-[100%]"
                />
              </figure>
              <div className="card-body">
                <h2 className="card-title">{el.title}</h2>
                <p>{el.description}</p>
                <p>price is {el.price}$</p>
                <div className="card-actions justify-end">
                  <button className="btn btn-primary">Buy Now</button>
                </div>
              </div>
            </div>
  )
}
