package org.quanphong.cinema.dao;

import java.util.List;

import org.quanphong.cinema.model.Seat;
import org.hibernate.Session;
import org.hibernate.SessionFactory;
import org.springframework.beans.factory.annotation.Autowired;
import org.springframework.stereotype.Repository;
@Repository
public class SeatDAO implements iSeatdao {
	@Autowired
	private SessionFactory sessionFactory;

	public void setSessionFactory(SessionFactory sf) {
		this.sessionFactory = sf;
	}

	public List<Seat> getAllSeats() {
		Session session = this.sessionFactory.getCurrentSession();
		List<Seat> seatList = session.createQuery("from Seat", Seat.class).list();
		return seatList;
	}

	public Seat getSeat(int id) {
		Session session = this.sessionFactory.getCurrentSession();
		Seat seat = session.find(Seat.class, id);
		return seat;
	}

	public Seat addSeat(Seat seat) {
		Session session = this.sessionFactory.getCurrentSession();
		session.persist(seat);
		return seat;
	}

	public void updateSeat(Seat seat) {
		Session session = this.sessionFactory.getCurrentSession();
		session.merge(seat);
	}
	
	public Seat updateSeatREST(Seat seat) {
		Session session = this.sessionFactory.getCurrentSession();
		session.merge(seat);
		return seat;
	}

	public void deleteSeat(int id) {
		Session session = this.sessionFactory.getCurrentSession();
		Seat p = session.getReference(Seat.class, id);
		if (null != p) {
			session.remove(p);
		}
	}	
}
