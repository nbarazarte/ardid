--
-- PostgreSQL database dump
--

-- Dumped from database version 17.5 (Ubuntu 17.5-1.pgdg24.04+1)
-- Dumped by pg_dump version 17.5 (Ubuntu 17.5-1.pgdg24.04+1)

SET statement_timeout = 0;
SET lock_timeout = 0;
SET idle_in_transaction_session_timeout = 0;
SET transaction_timeout = 0;
SET client_encoding = 'UTF8';
SET standard_conforming_strings = on;
SELECT pg_catalog.set_config('search_path', '', false);
SET check_function_bodies = false;
SET xmloption = content;
SET client_min_messages = warning;
SET row_security = off;

--
-- Name: ardid; Type: SCHEMA; Schema: -; Owner: postgres
--

CREATE SCHEMA ardid;


ALTER SCHEMA ardid OWNER TO postgres;

--
-- Name: log_documento_archivos_delete(); Type: FUNCTION; Schema: ardid; Owner: postgres
--

CREATE FUNCTION ardid.log_documento_archivos_delete() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO ardid.documento_archivos_log(archivo_id, data)
    VALUES (
        OLD.id,
        to_jsonb(OLD)
    );
    RETURN OLD;
END;
$$;


ALTER FUNCTION ardid.log_documento_archivos_delete() OWNER TO postgres;

--
-- Name: log_documento_archivos_insert(); Type: FUNCTION; Schema: ardid; Owner: postgres
--

CREATE FUNCTION ardid.log_documento_archivos_insert() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO ardid.documento_archivos_log(archivo_id, data)
    VALUES (
        NEW.id,
        to_jsonb(NEW)
    );
    RETURN NEW;
END;
$$;


ALTER FUNCTION ardid.log_documento_archivos_insert() OWNER TO postgres;

--
-- Name: log_documento_archivos_update(); Type: FUNCTION; Schema: ardid; Owner: postgres
--

CREATE FUNCTION ardid.log_documento_archivos_update() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO ardid.documento_archivos_log(archivo_id, data)
    VALUES (
        NEW.id,
        to_jsonb(NEW)
    );
    RETURN NEW;
END;
$$;


ALTER FUNCTION ardid.log_documento_archivos_update() OWNER TO postgres;

--
-- Name: log_documentos_delete(); Type: FUNCTION; Schema: ardid; Owner: postgres
--

CREATE FUNCTION ardid.log_documentos_delete() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO ardid.documentos_log(documento_id, data)
    VALUES (
        OLD.id,
        to_jsonb(OLD)
    );
    RETURN OLD;
END;
$$;


ALTER FUNCTION ardid.log_documentos_delete() OWNER TO postgres;

--
-- Name: log_documentos_insert(); Type: FUNCTION; Schema: ardid; Owner: postgres
--

CREATE FUNCTION ardid.log_documentos_insert() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO ardid.documentos_log(documento_id, data)
    VALUES (
        NEW.id,
        to_jsonb(NEW)
    );
    RETURN NEW;
END;
$$;


ALTER FUNCTION ardid.log_documentos_insert() OWNER TO postgres;

--
-- Name: log_documentos_update(); Type: FUNCTION; Schema: ardid; Owner: postgres
--

CREATE FUNCTION ardid.log_documentos_update() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO ardid.documentos_log(documento_id, data)
    VALUES (
        NEW.id,
        to_jsonb(NEW)
    );
    RETURN NEW;
END;
$$;


ALTER FUNCTION ardid.log_documentos_update() OWNER TO postgres;

--
-- Name: ardidlog_documento_archivos_insert(); Type: FUNCTION; Schema: public; Owner: postgres
--

CREATE FUNCTION public.ardidlog_documento_archivos_insert() RETURNS trigger
    LANGUAGE plpgsql
    AS $$
BEGIN
    INSERT INTO ardid.documento_archivos_log(archivo_id, data)
    VALUES (
        NEW.id,
        to_jsonb(NEW)
    );
    RETURN NEW;
END;
$$;


ALTER FUNCTION public.ardidlog_documento_archivos_insert() OWNER TO postgres;

SET default_tablespace = '';

SET default_table_access_method = heap;

--
-- Name: correlativos; Type: TABLE; Schema: ardid; Owner: postgres
--

CREATE TABLE ardid.correlativos (
    id bigint NOT NULL,
    id_tipo integer NOT NULL,
    ano character varying(4) NOT NULL,
    correlativo integer DEFAULT 0 NOT NULL
);


ALTER TABLE ardid.correlativos OWNER TO postgres;

--
-- Name: TABLE correlativos; Type: COMMENT; Schema: ardid; Owner: postgres
--

COMMENT ON TABLE ardid.correlativos IS '6= Punto de Cuenta, 7=Acta de Asamblea, 10=Minuta, 11=Oficio, 12=Memorandum';


--
-- Name: correlativos_id_seq; Type: SEQUENCE; Schema: ardid; Owner: postgres
--

CREATE SEQUENCE ardid.correlativos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE ardid.correlativos_id_seq OWNER TO postgres;

--
-- Name: correlativos_id_seq; Type: SEQUENCE OWNED BY; Schema: ardid; Owner: postgres
--

ALTER SEQUENCE ardid.correlativos_id_seq OWNED BY ardid.correlativos.id;


--
-- Name: datos_maestro; Type: TABLE; Schema: ardid; Owner: postgres
--

CREATE TABLE ardid.datos_maestro (
    id integer NOT NULL,
    str_tipo text NOT NULL,
    str_nombre text NOT NULL,
    str_descripcion text NOT NULL,
    bol_eliminado boolean DEFAULT false NOT NULL,
    fecha_creacion time with time zone DEFAULT now() NOT NULL
);


ALTER TABLE ardid.datos_maestro OWNER TO postgres;

--
-- Name: datos_maestro_id_seq; Type: SEQUENCE; Schema: ardid; Owner: postgres
--

CREATE SEQUENCE ardid.datos_maestro_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE ardid.datos_maestro_id_seq OWNER TO postgres;

--
-- Name: datos_maestro_id_seq; Type: SEQUENCE OWNED BY; Schema: ardid; Owner: postgres
--

ALTER SEQUENCE ardid.datos_maestro_id_seq OWNED BY ardid.datos_maestro.id;


--
-- Name: documento_archivos; Type: TABLE; Schema: ardid; Owner: postgres
--

CREATE TABLE ardid.documento_archivos (
    id bigint NOT NULL,
    documento_id bigint NOT NULL,
    str_ruta_archivo text NOT NULL,
    estatus_id bigint,
    bol_eliminado boolean DEFAULT false NOT NULL,
    fecha_creacion timestamp with time zone DEFAULT now() NOT NULL,
    str_observacion text,
    usuario_id bigint
);


ALTER TABLE ardid.documento_archivos OWNER TO postgres;

--
-- Name: documento_archivos_id_seq; Type: SEQUENCE; Schema: ardid; Owner: postgres
--

ALTER TABLE ardid.documento_archivos ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME ardid.documento_archivos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: documento_archivos_log; Type: TABLE; Schema: ardid; Owner: postgres
--

CREATE TABLE ardid.documento_archivos_log (
    id bigint NOT NULL,
    archivo_id bigint NOT NULL,
    data jsonb NOT NULL,
    fecha_log timestamp with time zone DEFAULT now()
);


ALTER TABLE ardid.documento_archivos_log OWNER TO postgres;

--
-- Name: documento_archivos_log_id_seq; Type: SEQUENCE; Schema: ardid; Owner: postgres
--

ALTER TABLE ardid.documento_archivos_log ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME ardid.documento_archivos_log_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: documentos; Type: TABLE; Schema: ardid; Owner: postgres
--

CREATE TABLE ardid.documentos (
    id bigint NOT NULL,
    str_titulo character varying(100) NOT NULL,
    tipo_id bigint NOT NULL,
    str_descripcion text,
    fecha_documento text NOT NULL,
    bol_eliminado boolean DEFAULT false NOT NULL,
    fecha_creacion timestamp with time zone DEFAULT now() NOT NULL,
    usuario_id integer NOT NULL,
    correlativo character varying(9) NOT NULL,
    correlativo_doc character varying(9)
);


ALTER TABLE ardid.documentos OWNER TO postgres;

--
-- Name: documentos_id_seq; Type: SEQUENCE; Schema: ardid; Owner: postgres
--

CREATE SEQUENCE ardid.documentos_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE ardid.documentos_id_seq OWNER TO postgres;

--
-- Name: documentos_id_seq; Type: SEQUENCE OWNED BY; Schema: ardid; Owner: postgres
--

ALTER SEQUENCE ardid.documentos_id_seq OWNED BY ardid.documentos.id;


--
-- Name: documentos_log; Type: TABLE; Schema: ardid; Owner: postgres
--

CREATE TABLE ardid.documentos_log (
    id bigint NOT NULL,
    documento_id bigint NOT NULL,
    data jsonb NOT NULL,
    fecha_log timestamp with time zone DEFAULT now()
);


ALTER TABLE ardid.documentos_log OWNER TO postgres;

--
-- Name: documentos_log_id_seq; Type: SEQUENCE; Schema: ardid; Owner: postgres
--

ALTER TABLE ardid.documentos_log ALTER COLUMN id ADD GENERATED ALWAYS AS IDENTITY (
    SEQUENCE NAME ardid.documentos_log_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1
);


--
-- Name: view_correlativos; Type: VIEW; Schema: ardid; Owner: postgres
--

CREATE VIEW ardid.view_correlativos AS
 SELECT id,
    id_tipo,
    ano,
    correlativo,
    lpad((correlativo)::text, 4, '0'::text) AS correlativo_formateado
   FROM ardid.correlativos;


ALTER VIEW ardid.view_correlativos OWNER TO postgres;

--
-- Name: VIEW view_correlativos; Type: COMMENT; Schema: ardid; Owner: postgres
--

COMMENT ON VIEW ardid.view_correlativos IS 'Muestra por que valor va el correlativo por año y tipo de documento';


--
-- Name: usuarios; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.usuarios (
    id integer NOT NULL,
    username character varying(50) NOT NULL,
    password character varying(255) NOT NULL,
    email character varying(100) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP
);


ALTER TABLE public.usuarios OWNER TO postgres;

--
-- Name: view_documentos; Type: VIEW; Schema: ardid; Owner: postgres
--

CREATE VIEW ardid.view_documentos AS
 SELECT DISTINCT ON (d.id) d.id,
    d.correlativo,
    d.correlativo_doc,
    d.str_titulo AS titulo,
    dm1.id AS tipo_id,
    dm1.str_nombre AS tipo,
    dm2.id AS estatus_id,
    dm2.str_nombre AS estatus,
    d.str_descripcion AS descripcion,
    d.fecha_documento,
    to_char(da.fecha_creacion, 'DD-MM-YYYY HH24:MI:SS'::text) AS fecha_creacion,
    u.username AS usuario,
    ( SELECT count(*) AS count
           FROM ardid.documento_archivos da_count
          WHERE ((da_count.documento_id = d.id) AND (da_count.bol_eliminado = false))) AS total_archivos
   FROM ((((ardid.documentos d
     LEFT JOIN ardid.datos_maestro dm1 ON ((dm1.id = d.tipo_id)))
     LEFT JOIN ardid.documento_archivos da ON ((da.documento_id = d.id)))
     LEFT JOIN ardid.datos_maestro dm2 ON ((dm2.id = da.estatus_id)))
     LEFT JOIN public.usuarios u ON ((u.id = da.usuario_id)))
  ORDER BY d.id, da.fecha_creacion DESC;


ALTER VIEW ardid.view_documentos OWNER TO postgres;

--
-- Name: view_documentos_archivos; Type: VIEW; Schema: ardid; Owner: postgres
--

CREATE VIEW ardid.view_documentos_archivos AS
 SELECT d.id,
    da.id AS archivo_id,
    d.correlativo,
    d.correlativo_doc,
    d.str_titulo AS titulo,
    dm1.id AS tipo_id,
    dm1.str_nombre AS tipo,
    dm2.id AS estatus_id,
    dm2.str_nombre AS estatus,
    da.str_ruta_archivo,
    d.str_descripcion AS descripcion,
    d.fecha_documento,
    to_char(da.fecha_creacion, 'DD-MM-YYYY HH24:MI:SS'::text) AS fecha_creacion,
    u.username AS usuario,
    da.str_observacion AS observacion
   FROM ((((ardid.documentos d
     JOIN ardid.datos_maestro dm1 ON ((dm1.id = d.tipo_id)))
     JOIN ardid.documento_archivos da ON ((da.documento_id = d.id)))
     JOIN ardid.datos_maestro dm2 ON ((dm2.id = da.estatus_id)))
     JOIN public.usuarios u ON ((u.id = da.usuario_id)))
  ORDER BY da.fecha_creacion DESC;


ALTER VIEW ardid.view_documentos_archivos OWNER TO postgres;

--
-- Name: auth_tokens; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.auth_tokens (
    id integer NOT NULL,
    user_id integer,
    token character varying(255) NOT NULL,
    created_at timestamp without time zone DEFAULT CURRENT_TIMESTAMP,
    expires_at timestamp without time zone NOT NULL,
    used boolean DEFAULT false
);


ALTER TABLE public.auth_tokens OWNER TO postgres;

--
-- Name: auth_tokens_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.auth_tokens_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.auth_tokens_id_seq OWNER TO postgres;

--
-- Name: auth_tokens_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.auth_tokens_id_seq OWNED BY public.auth_tokens.id;


--
-- Name: error_logs_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.error_logs_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.error_logs_id_seq OWNER TO postgres;

--
-- Name: opciones; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.opciones (
    id bigint NOT NULL,
    str_nombre text NOT NULL,
    bol_eliminado boolean DEFAULT false NOT NULL,
    fecha_creacion time with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.opciones OWNER TO postgres;

--
-- Name: opciones-sistemas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."opciones-sistemas" (
    id bigint NOT NULL,
    sistema_id bigint NOT NULL,
    opcion_id bigint NOT NULL,
    bol_eliminado boolean DEFAULT false NOT NULL,
    fecha_creacion time with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public."opciones-sistemas" OWNER TO postgres;

--
-- Name: opciones-sistemas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."opciones-sistemas_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."opciones-sistemas_id_seq" OWNER TO postgres;

--
-- Name: opciones-sistemas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."opciones-sistemas_id_seq" OWNED BY public."opciones-sistemas".id;


--
-- Name: opciones_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.opciones_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.opciones_id_seq OWNER TO postgres;

--
-- Name: opciones_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.opciones_id_seq OWNED BY public.opciones.id;


--
-- Name: sistemas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public.sistemas (
    id bigint NOT NULL,
    str_nombre text NOT NULL,
    bol_eliminado boolean DEFAULT false NOT NULL,
    fecha_creacion time with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public.sistemas OWNER TO postgres;

--
-- Name: sistemas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.sistemas_id_seq
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.sistemas_id_seq OWNER TO postgres;

--
-- Name: sistemas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.sistemas_id_seq OWNED BY public.sistemas.id;


--
-- Name: usuarios-sistemas; Type: TABLE; Schema: public; Owner: postgres
--

CREATE TABLE public."usuarios-sistemas" (
    id bigint NOT NULL,
    sistema_id bigint NOT NULL,
    usuario_id bigint NOT NULL,
    bol_eliminado boolean DEFAULT false NOT NULL,
    fecha_creacion time with time zone DEFAULT now() NOT NULL
);


ALTER TABLE public."usuarios-sistemas" OWNER TO postgres;

--
-- Name: usuarios-sistemas_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public."usuarios-sistemas_id_seq"
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public."usuarios-sistemas_id_seq" OWNER TO postgres;

--
-- Name: usuarios-sistemas_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public."usuarios-sistemas_id_seq" OWNED BY public."usuarios-sistemas".id;


--
-- Name: usuarios_id_seq; Type: SEQUENCE; Schema: public; Owner: postgres
--

CREATE SEQUENCE public.usuarios_id_seq
    AS integer
    START WITH 1
    INCREMENT BY 1
    NO MINVALUE
    NO MAXVALUE
    CACHE 1;


ALTER SEQUENCE public.usuarios_id_seq OWNER TO postgres;

--
-- Name: usuarios_id_seq; Type: SEQUENCE OWNED BY; Schema: public; Owner: postgres
--

ALTER SEQUENCE public.usuarios_id_seq OWNED BY public.usuarios.id;


--
-- Name: correlativos id; Type: DEFAULT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.correlativos ALTER COLUMN id SET DEFAULT nextval('ardid.correlativos_id_seq'::regclass);


--
-- Name: datos_maestro id; Type: DEFAULT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.datos_maestro ALTER COLUMN id SET DEFAULT nextval('ardid.datos_maestro_id_seq'::regclass);


--
-- Name: documentos id; Type: DEFAULT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.documentos ALTER COLUMN id SET DEFAULT nextval('ardid.documentos_id_seq'::regclass);


--
-- Name: auth_tokens id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auth_tokens ALTER COLUMN id SET DEFAULT nextval('public.auth_tokens_id_seq'::regclass);


--
-- Name: opciones id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.opciones ALTER COLUMN id SET DEFAULT nextval('public.opciones_id_seq'::regclass);


--
-- Name: opciones-sistemas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."opciones-sistemas" ALTER COLUMN id SET DEFAULT nextval('public."opciones-sistemas_id_seq"'::regclass);


--
-- Name: sistemas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sistemas ALTER COLUMN id SET DEFAULT nextval('public.sistemas_id_seq'::regclass);


--
-- Name: usuarios id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios ALTER COLUMN id SET DEFAULT nextval('public.usuarios_id_seq'::regclass);


--
-- Name: usuarios-sistemas id; Type: DEFAULT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."usuarios-sistemas" ALTER COLUMN id SET DEFAULT nextval('public."usuarios-sistemas_id_seq"'::regclass);


--
-- Data for Name: correlativos; Type: TABLE DATA; Schema: ardid; Owner: postgres
--

COPY ardid.correlativos (id, id_tipo, ano, correlativo) FROM stdin;
1	6	2017	1
2	6	2018	1
3	6	2019	1
4	6	2020	1
5	6	2021	1
6	6	2022	1
7	6	2023	1
8	6	2024	1
10	7	2017	1
11	7	2018	1
12	7	2019	1
13	7	2020	1
14	7	2021	1
15	7	2022	1
16	7	2023	1
17	7	2024	1
19	10	2017	1
20	10	2018	1
21	10	2019	1
22	10	2020	1
23	10	2021	1
24	10	2022	1
25	10	2023	1
26	10	2024	1
28	11	2017	1
29	11	2018	1
30	11	2019	1
31	11	2020	1
32	11	2021	1
33	11	2022	1
34	11	2023	1
35	11	2024	1
37	12	2017	1
38	12	2018	1
39	12	2019	1
40	12	2020	1
41	12	2021	1
42	12	2022	1
43	12	2023	1
44	12	2024	1
27	10	2025	1
45	12	2025	1
9	6	2025	1
36	11	2025	2
18	7	2025	2
\.


--
-- Data for Name: datos_maestro; Type: TABLE DATA; Schema: ardid; Owner: postgres
--

COPY ardid.datos_maestro (id, str_tipo, str_nombre, str_descripcion, bol_eliminado, fecha_creacion) FROM stdin;
3	estatus	Aprobado	Documento aprobado	f	12:51:13.690577-04
4	estatus	Rechazado	Documento no cumple con los requisitos	f	12:51:13.690577-04
5	estatus	Pendiente	Documento en espera de revisión	f	12:51:13.690577-04
6	tipo_documento	Punto de Cuenta	Documento Punto de Cuenta	f	12:52:57.928757-04
7	tipo_documento	Acta de Asamblea	Documento Acta de Asamblea	f	12:52:57.928757-04
9	estatus	Modificado	Documento modificado	f	13:57:08.723182-04
10	tipo_documento	Minuta	Documento Minuta	f	13:58:24.930184-04
11	tipo_documento	Oficio	Documento Oficio	f	14:20:38.223348-04
12	tipo_documento	Memorandum	Documento Memorandum	f	14:20:38.223348-04
\.


--
-- Data for Name: documento_archivos; Type: TABLE DATA; Schema: ardid; Owner: postgres
--

COPY ardid.documento_archivos (id, documento_id, str_ruta_archivo, estatus_id, bol_eliminado, fecha_creacion, str_observacion, usuario_id) FROM stdin;
\.


--
-- Data for Name: documento_archivos_log; Type: TABLE DATA; Schema: ardid; Owner: postgres
--

COPY ardid.documento_archivos_log (id, archivo_id, data, fecha_log) FROM stdin;
\.


--
-- Data for Name: documentos; Type: TABLE DATA; Schema: ardid; Owner: postgres
--

COPY ardid.documentos (id, str_titulo, tipo_id, str_descripcion, fecha_documento, bol_eliminado, fecha_creacion, usuario_id, correlativo, correlativo_doc) FROM stdin;
\.


--
-- Data for Name: documentos_log; Type: TABLE DATA; Schema: ardid; Owner: postgres
--

COPY ardid.documentos_log (id, documento_id, data, fecha_log) FROM stdin;
\.


--
-- Data for Name: auth_tokens; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.auth_tokens (id, user_id, token, created_at, expires_at, used) FROM stdin;
\.


--
-- Data for Name: opciones; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.opciones (id, str_nombre, bol_eliminado, fecha_creacion) FROM stdin;
1	Crear	f	15:34:42.272965-04
2	Buscar	f	15:34:50.955158-04
3	Eliminar	f	15:34:56.608934-04
\.


--
-- Data for Name: opciones-sistemas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."opciones-sistemas" (id, sistema_id, opcion_id, bol_eliminado, fecha_creacion) FROM stdin;
1	1	1	f	15:36:15.349865-04
2	1	2	f	15:36:20.466016-04
3	1	3	f	15:36:24.955395-04
\.


--
-- Data for Name: sistemas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.sistemas (id, str_nombre, bol_eliminado, fecha_creacion) FROM stdin;
1	Ardid	f	15:31:52.511692-04
\.


--
-- Data for Name: usuarios; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public.usuarios (id, username, password, email, created_at) FROM stdin;
3	cuspal	$2a$10$ScGLqpWdILkZ/2iVaLtO/eKEKiOv5vvy62crrzQRAPWv8Oq7EJ9LO	cuspal@gmail.com	2025-02-04 14:34:36.472754
34	nbarazarte	$2a$10$NxfhU3TcYYvelZ5s3ywu6.HxZT3HC/wMFC6ovbHEBkh3BhXNtBlRi	nbarazarte@gmail.com	2025-06-23 10:45:08.992609
35	carocha	$2a$10$n2LFFkEMgPP6r5Xw9WrCqekGsRr2lN3qfH6vYcuViX6/QwRgfLnOe	carocha@cuspal.gob.ve	2025-07-09 09:35:45.634364
36	angel	$2a$10$s4CrX6rzKnSws5HazGBhkOIPeVWZMG3JFAK9iBSXfLj/o4LXsE42G	angel@gmail.com	2025-07-30 15:37:12.14193
37	yuratsi	$2a$10$ltRBWsI.sycoWwp0lkSNHOfh2AQg7Dsp57VuvG.0agr7Ixa4QjfDa	yura@gmail.com	2025-07-30 15:43:11.173014
\.


--
-- Data for Name: usuarios-sistemas; Type: TABLE DATA; Schema: public; Owner: postgres
--

COPY public."usuarios-sistemas" (id, sistema_id, usuario_id, bol_eliminado, fecha_creacion) FROM stdin;
\.


--
-- Name: correlativos_id_seq; Type: SEQUENCE SET; Schema: ardid; Owner: postgres
--

SELECT pg_catalog.setval('ardid.correlativos_id_seq', 45, true);


--
-- Name: datos_maestro_id_seq; Type: SEQUENCE SET; Schema: ardid; Owner: postgres
--

SELECT pg_catalog.setval('ardid.datos_maestro_id_seq', 12, true);


--
-- Name: documento_archivos_id_seq; Type: SEQUENCE SET; Schema: ardid; Owner: postgres
--

SELECT pg_catalog.setval('ardid.documento_archivos_id_seq', 1, false);


--
-- Name: documento_archivos_log_id_seq; Type: SEQUENCE SET; Schema: ardid; Owner: postgres
--

SELECT pg_catalog.setval('ardid.documento_archivos_log_id_seq', 1, false);


--
-- Name: documentos_id_seq; Type: SEQUENCE SET; Schema: ardid; Owner: postgres
--

SELECT pg_catalog.setval('ardid.documentos_id_seq', 1, false);


--
-- Name: documentos_log_id_seq; Type: SEQUENCE SET; Schema: ardid; Owner: postgres
--

SELECT pg_catalog.setval('ardid.documentos_log_id_seq', 1, false);


--
-- Name: auth_tokens_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.auth_tokens_id_seq', 405, true);


--
-- Name: error_logs_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.error_logs_id_seq', 1, false);


--
-- Name: opciones-sistemas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."opciones-sistemas_id_seq"', 3, true);


--
-- Name: opciones_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.opciones_id_seq', 3, true);


--
-- Name: sistemas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.sistemas_id_seq', 1, true);


--
-- Name: usuarios-sistemas_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public."usuarios-sistemas_id_seq"', 1, false);


--
-- Name: usuarios_id_seq; Type: SEQUENCE SET; Schema: public; Owner: postgres
--

SELECT pg_catalog.setval('public.usuarios_id_seq', 37, true);


--
-- Name: correlativos correlativos_pkey; Type: CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.correlativos
    ADD CONSTRAINT correlativos_pkey PRIMARY KEY (id);


--
-- Name: datos_maestro datos_maestro_pkey; Type: CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.datos_maestro
    ADD CONSTRAINT datos_maestro_pkey PRIMARY KEY (id);


--
-- Name: documento_archivos_log documento_archivos_log_pkey; Type: CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.documento_archivos_log
    ADD CONSTRAINT documento_archivos_log_pkey PRIMARY KEY (id);


--
-- Name: documento_archivos documento_archivos_pkey; Type: CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.documento_archivos
    ADD CONSTRAINT documento_archivos_pkey PRIMARY KEY (id);


--
-- Name: documentos_log documentos_log_pkey; Type: CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.documentos_log
    ADD CONSTRAINT documentos_log_pkey PRIMARY KEY (id);


--
-- Name: documentos documentos_pkey; Type: CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.documentos
    ADD CONSTRAINT documentos_pkey PRIMARY KEY (id);


--
-- Name: auth_tokens auth_tokens_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auth_tokens
    ADD CONSTRAINT auth_tokens_pkey PRIMARY KEY (id);


--
-- Name: opciones-sistemas opciones-sistemas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."opciones-sistemas"
    ADD CONSTRAINT "opciones-sistemas_pkey" PRIMARY KEY (id);


--
-- Name: opciones opciones_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.opciones
    ADD CONSTRAINT opciones_pkey PRIMARY KEY (id);


--
-- Name: sistemas sistemas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.sistemas
    ADD CONSTRAINT sistemas_pkey PRIMARY KEY (id);


--
-- Name: usuarios-sistemas usuarios-sistemas_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."usuarios-sistemas"
    ADD CONSTRAINT "usuarios-sistemas_pkey" PRIMARY KEY (id);


--
-- Name: usuarios usuarios_email_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_email_key UNIQUE (email);


--
-- Name: usuarios usuarios_pkey; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_pkey PRIMARY KEY (id);


--
-- Name: usuarios usuarios_username_key; Type: CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.usuarios
    ADD CONSTRAINT usuarios_username_key UNIQUE (username);


--
-- Name: documento_archivos trigger_log_documento_archivos; Type: TRIGGER; Schema: ardid; Owner: postgres
--

CREATE TRIGGER trigger_log_documento_archivos AFTER INSERT ON ardid.documento_archivos FOR EACH ROW EXECUTE FUNCTION ardid.log_documento_archivos_insert();


--
-- Name: documento_archivos trigger_log_documento_archivos_delete; Type: TRIGGER; Schema: ardid; Owner: postgres
--

CREATE TRIGGER trigger_log_documento_archivos_delete AFTER DELETE ON ardid.documento_archivos FOR EACH ROW EXECUTE FUNCTION ardid.log_documento_archivos_delete();


--
-- Name: documento_archivos trigger_log_documento_archivos_update; Type: TRIGGER; Schema: ardid; Owner: postgres
--

CREATE TRIGGER trigger_log_documento_archivos_update AFTER UPDATE ON ardid.documento_archivos FOR EACH ROW EXECUTE FUNCTION ardid.log_documento_archivos_update();


--
-- Name: documentos trigger_log_documentos; Type: TRIGGER; Schema: ardid; Owner: postgres
--

CREATE TRIGGER trigger_log_documentos AFTER INSERT ON ardid.documentos FOR EACH ROW EXECUTE FUNCTION ardid.log_documentos_insert();


--
-- Name: documentos trigger_log_documentos_delete; Type: TRIGGER; Schema: ardid; Owner: postgres
--

CREATE TRIGGER trigger_log_documentos_delete AFTER DELETE ON ardid.documentos FOR EACH ROW EXECUTE FUNCTION ardid.log_documentos_delete();


--
-- Name: documentos trigger_log_documentos_update; Type: TRIGGER; Schema: ardid; Owner: postgres
--

CREATE TRIGGER trigger_log_documentos_update AFTER UPDATE ON ardid.documentos FOR EACH ROW EXECUTE FUNCTION ardid.log_documentos_update();


--
-- Name: documento_archivos fk_documento_id; Type: FK CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.documento_archivos
    ADD CONSTRAINT fk_documento_id FOREIGN KEY (documento_id) REFERENCES ardid.documentos(id) ON UPDATE CASCADE ON DELETE CASCADE;


--
-- Name: documentos fk_usuario_id; Type: FK CONSTRAINT; Schema: ardid; Owner: postgres
--

ALTER TABLE ONLY ardid.documentos
    ADD CONSTRAINT fk_usuario_id FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) NOT VALID;


--
-- Name: auth_tokens auth_tokens_user_id_fkey; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public.auth_tokens
    ADD CONSTRAINT auth_tokens_user_id_fkey FOREIGN KEY (user_id) REFERENCES public.usuarios(id);


--
-- Name: opciones-sistemas fk_opciones; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."opciones-sistemas"
    ADD CONSTRAINT fk_opciones FOREIGN KEY (opcion_id) REFERENCES public.opciones(id) NOT VALID;


--
-- Name: usuarios-sistemas fk_sistema; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."usuarios-sistemas"
    ADD CONSTRAINT fk_sistema FOREIGN KEY (sistema_id) REFERENCES public.sistemas(id) NOT VALID;


--
-- Name: opciones-sistemas fk_sistemas; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."opciones-sistemas"
    ADD CONSTRAINT fk_sistemas FOREIGN KEY (sistema_id) REFERENCES public.sistemas(id) NOT VALID;


--
-- Name: usuarios-sistemas fk_usuario; Type: FK CONSTRAINT; Schema: public; Owner: postgres
--

ALTER TABLE ONLY public."usuarios-sistemas"
    ADD CONSTRAINT fk_usuario FOREIGN KEY (usuario_id) REFERENCES public.usuarios(id) NOT VALID;


--
-- PostgreSQL database dump complete
--

