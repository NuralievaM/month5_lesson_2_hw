import "./ViewUsers.css"

const ViewUsers = ({ title }) => {
    const users = [
        {
            id: 1,
            name: "Aarav",
            age: 25,
            rating: 5,
            city: "Delhi",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202705/pexels-monirulislam-33261970_iuodli.jpg",
            isPremium: true
        },
        {
            id: 2,
            name: "Priya",
            age: 38,
            rating: 5,
            city: "Delhi",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202791/pexels-marcos-felipe-177641462-13331367_ohmns0.jpg",
            isPremium: true
        },
        {
            id: 3,
            name: "Chen",
            age: 40,
            rating: 5,
            city: "Beijing",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202767/pexels-kooldark-17050138_k0l7n5.jpg",
            isPremium: true
        },
        {
            id: 4,
            name: "Hana",
            age: 28,
            rating: 5,
            city: "Singapore",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202811/pexels-hanuman-photo-studio-564865561-26728097_idpard.jpg",
            isPremium: true
        },
        {
            id: 5,
            name: "Lei",
            age: 32,
            rating: 5,
            city: "Beijing",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202812/pexels-kooldark-33100455_bnqfxm.jpg",
            isPremium: true
        },
        {
            id: 6,
            name: "Tien",
            age: 14,
            rating: 35,
            city: "Singapore",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202813/pexels-kooldark-32844861_smembl.jpg",
            isPremium: true
        },
        {
            id: 7,
            name: "Preeti",
            age: 29,
            rating: 5,
            city: "London",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202813/pexels-skgphotography-20454420_pziefi.jpg",
            isPremium: true
        },
        {
            id: 8,
            name: "Raj",
            age: 28,
            rating: 5,
            city: "New-York",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202814/pexels-theamritdev-36739631_zqgwqq.jpg",
            isPremium: true
        },
        {
            id: 9,
            name: "Belinda",
            age: 34,
            rating: 5,
            city: "Shanghai",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203733/pexels-kooldark-29995891_smtjjg.jpg",
            isPremium: true
        },
        {
            id: 10,
            name: "Mikhail",
            age: 42,
            rating: 5,
            city: "Moscow",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203733/pexels-mikhail-nilov-6592361_jcrmrx.jpg",
            isPremium: true
        },
        {
            id: 11,
            name: "William",
            age: 58,
            rating: 4.9,
            city: "New-York",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203734/pexels-kampus-8353832_yhgdbd.jpg",
            isPremium: false
        },
        {
            id: 12,
            name: "Richard",
            age: 44,
            rating: 4.8,
            city: "New-York",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203734/pexels-estudio37rd-30977337_xdmjs8.jpg",
            isPremium: false
        },
        {
            id: 13,
            name: "Robert",
            age: 62,
            rating: 4.8,
            city: "Amsterdam",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203734/pexels-cristian-rojas-10041269_hlj9tq.jpg",
            isPremium: false
        },
        {
            id: 14,
            name: "David",
            age: 42,
            rating: 4.8,
            city: "Paris",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203734/pexels-itay-verchik-1150587-16970452_zhhtw8.jpg",
            isPremium: false
        },
        {
            id: 15,
            name: "Cherry",
            age: 19,
            rating: 4.7,
            city: "Bangkok",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780204883/pexels-faza-zeed-162810616-13523528_gqt71x.jpg",
            isPremium: false
        },
        {
            id: 16,
            name: "Anna",
            age: 22,
            rating: 4.7,
            city: "Ufa",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203736/pexels-konrads-photo-36215326_ytrwyi.jpg",
            isPremium: false
        },
        {
            id: 17,
            name: "Laura",
            age: 36,
            rating: 4.6,
            city: "Paris",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780203735/pexels-edmond-dantes-4342352_d4oren.jpg",
            isPremium: false
        },
        {
            id: 18,
            name: "Svetlana",
            age: 48,
            rating: 4.5,
            city: "Moscow",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202813/pexels-albarracin-30781749_z2vprx.jpg",
            isPremium: false
        },
        {
            id: 19,
            name: "Noor",
            age: 42,
            rating: 4,
            city: "Madrid",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780202814/pexels-david-escala-de-almeida-1100840-24233281_g0yh7t.jpg",
            isPremium: false
        },
        {
            id: 20,
            name: "Alice",
            age: 19,
            rating: 3.9,
            city: "Paris",
            img: "https://res.cloudinary.com/dfrayeq4q/image/upload/v1780204888/pexels-maverruz-37101831_jtx722.jpg",
            isPremium: false
        },
    ]

    const userClick = (user) => {
        return console.log(user)
    }

    return (
        <>
            <h1>{title}</h1>
            <div className="container">
                {users.map((user) => {
                    return (

                        <div key={user.id} className={`user ${user.isPremium ? "premium" : ""}`} onClick={() => { userClick(user) }}>
                            {user.isPremium && (
                                <span className="premium-badge">Премиум</span>
                            )}
                            <img src={user.img} alt={user.name} />
                            <p>{user.name}, {user.age}</p>
                            <p>city: {user.city}</p>
                            <p>rating: {user.rating}</p>
                        </div>

                    )
                })}
            </div>
        </>
    )
}

export default ViewUsers
