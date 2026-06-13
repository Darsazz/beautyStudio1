import { useState, useEffect, useMemo } from "react";
import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";
import { IMaskInput } from "react-imask";
import { supabase } from "../../lib/supabase";
import { masters, serviceDuration } from "../../lib/mastersData";
import { registerLocale } from "react-datepicker";
import { ru } from "date-fns/locale";

registerLocale("ru", ru);

function BookingForm({ onClose }) {

  const [selectedDate, setSelectedDate] = useState(null);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");

  const [service, setService] = useState("");
  const [master, setMaster] = useState("");
  const [time, setTime] = useState("");


  const [notification, setNotification] = useState(null);
  const [bookedSlots, setBookedSlots] = useState([]);

  const maxDate = new Date(); 
  maxDate.setMonth(maxDate.getMonth() + 1);

  const formatDate = (date) => {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, "0");
    const day = String(date.getDate()).padStart(2, "0");

    return `${year}-${month}-${day}`;
  };

  const duration = serviceDuration[service] || 60;
  const timeSlots = useMemo(() => {
  const slots = [];

  const start = 9 * 60;
  const end = 20 * 60;

  const toMin = (t) => {
    const [h, m] = t.split(":").map(Number);
    return h * 60 + m;
  };

  for (let t = start; t + duration <= end; t += duration) {
    const label = `${String(Math.floor(t / 60)).padStart(2, "0")}:${String(
      t % 60
    ).padStart(2, "0")}`;

    const isBlocked = bookedSlots.some((b) => {
      const bStart = toMin(b.time);
      const bDuration = serviceDuration[b.service] || 60;
      const bEnd = bStart + bDuration;

      return t < bEnd && t + duration > bStart;
    });

    slots.push({
      time: label,
      disabled: isBlocked,
    });
  }

  return slots;
}, [bookedSlots, duration]);


  const allServices = Array.from(
    new Set(masters.flatMap((m) => m.services))
  );
  
    useEffect(() => {
    if (!service) return;

    const found = masters.find((m) =>
      m.services.includes(service)
    );

    if (found) {
      setMaster(found.name);
    }
  }, [service]);


  useEffect(() => {
    if (!selectedDate || !master) return;

    const fetchBooked = async () => {
      const formattedDate = formatDate(selectedDate);

      const { data, error } = await supabase
        .from("beautyStudio")
        .select("time, service")
        .eq("date", formattedDate)
        .eq("master", master)
        .order("created_at", { ascending: true });

      if (!error) {
        setBookedSlots(data || []);
      }
    };

    fetchBooked();
  }, [selectedDate, master]);

  const handleSubmit = async (e) => {
    e.preventDefault();

    console.log("КНОПКА НАЖАТА");

    if (
      !selectedDate ||
      !name.trim() ||
      phone.includes("_") ||
      !service ||
      !master ||
      !time
    ) {
      setNotification({
        type: "error",
        text: "Пожалуйста, заполните все поля"
      });

      setTimeout(() => {
        setNotification(null);
      }, 3000);

      return;
    }

    const formattedDate = formatDate(selectedDate)

    const { data, error } = await supabase
    .from("beautyStudio")
    .select("*")
    .eq("date", formattedDate)
    .eq("time", time)
    .eq("master", master)
    .order("created_at", { ascending: true });

    console.log("DATA", data);
    console.log("LENGTH", data?.length);

      console.log("Проверка записи:", data);
      console.log("Дата:", formattedDate);
      console.log("Время:", time);
      console.log("Мастер:", master);

    if (error) {
      console.error(error);
      return;
    }

    if (data.length > 0) {
      setNotification({
        type: "error",
        text: "Это время уже занято"
      });

      setTimeout(() => {
        setNotification(null);
      }, 3000);
      return;
    }


      const { error: insertError } = await supabase
      .from("beautyStudio")
      .insert([
        {
          name,
          phone,
          master,
          date: formattedDate,
          time,
          service
        },
      ]);

    console.log("INSERT ERROR:", insertError);

    if (insertError) {
      console.error(insertError);
      setNotification({
        type: "error",
        text: "Ошибка записи"
      });

      setTimeout(() => {
        setNotification(null);
      }, 3000);
      return;
    }

    setNotification({
      type: "success",
      text: "Вы успешно записались 🎉"
    });

    setTimeout(() => {
      setNotification(null);
    }, 3000);

    setName("");
    setPhone("");
    setService("");
    setMaster("");
    setTime("");
    setSelectedDate(null);
  };

    
  const formContent = (
    <>
      <h2>Запись на процедуру</h2>
      

      <p className="booking-subtitle">
        Заполните форму, и мы свяжемся с вами для подтверждения записи
      </p>

      <form className="booking-form" onSubmit={handleSubmit}>
        <label>Имя</label>
        <input
          type="text"
          value={name}
          placeholder="Введите ваше имя"
          onChange={(e) => {
            const value = e.target.value.replace(
              /[^а-яА-ЯёЁa-zA-Z\s]/g,
              ""
            );

            setName(value);
          }}
        />

        <label>Номер телефона</label>
        <IMaskInput
          mask="+7 (000) 000-00-00"
          lazy={false}
          value={phone}
          onAccept={(value) => setPhone(value)}
          placeholder="+7 (___) ___-__-__"
          className="your-input-class"
        />

          <label>Услуга</label>
          <select value={service} onChange={(e) => setService(e.target.value)}>
            <option value="">Выберите услугу</option>

            {allServices.map((s) => (
              <option key={s} value={s}>
                {s}
              </option>
            ))}
          </select>

        <label>Мастер</label>
        <select value={master} onChange={(e) => setMaster(e.target.value)}>
          <option value="">Выберите мастера</option>
          <option>Анна Владиславовна</option>
          <option>Екатерина Алексеевна</option>
          <option>Мария Андреевна</option>
        </select>

        <div className="booking-row">
          <div className="booking-field">
            <label>Дата</label>
            <DatePicker
              selected={selectedDate}
              onChange={(date) => setSelectedDate(date)}
              dateFormat="dd.MM.yyyy"
              locale="ru"
              minDate={new Date()}
              maxDate={maxDate}
              placeholderText="Выберите дату"
              className="booking-datepicker"
              filterDate={(date) => date.getDay() !== 0}
            />
          </div>

          

          <div className="booking-field">
            <label>Время</label>
            <select value={time} onChange={(e) => setTime(e.target.value)}>
            <option value="">Выберите время</option>

            {timeSlots.map((slot) => (
              <option
                key={slot.time}
                value={slot.time}
                disabled={slot.disabled}
              >
                {slot.disabled
                  ? `ЗАНЯТО — ${slot.time}`
                  : slot.time}
              </option>
            ))}
          </select>
          </div>
        </div>

        <div className="payment-section">
          <h3>Предоплата</h3>

          <p className="payment-text">
            Для подтверждения записи требуется предоплата 1000 ₽
          </p>

          <button
            type="button"
            className="payment-btn"
            onClick={() =>
              window.open(
                "https://buy.stripe.com/test_eVqeV50HMceY91J8Wt6J200",
                "_blank"
              )
            }
          >
            Оплатить 1000 ₽
          </button>
        </div>

        {notification && (
        <div className={`booking-notification ${notification.type}`}>
          {notification.text}
        </div>
        )}

        <button type="submit" className="booking-btn">
          Записаться
        </button>
      </form>
    </>
  );

  if (!onClose) {
    return (
      <section className="booking-section" id="booking">
        <div className="booking-card">
          {formContent}
        </div>
      </section>
    );
  }

  return (
    <div
      className="booking-overlay"
      onClick={onClose}
    >
      <section
        className="booking-card"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          className="booking-close"
          onClick={onClose}
        >
          ✕
        </button>

        {formContent}
      </section>
    </div>
  );
}

export default BookingForm;